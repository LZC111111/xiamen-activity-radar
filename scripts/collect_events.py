#!/usr/bin/env python3
"""厦门活动雷达：采集豆瓣同城列表，并合并人工补录的演唱会数据。

设计原则：
1. 抓取失败不清空旧数据；
2. 数据源状态如实记录；
3. 人工补录表每次运行都会合并；
4. 输出结构与现有网页完全一致。
"""
from __future__ import annotations

import hashlib
import json
import os
import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

try:
    from zoneinfo import ZoneInfo
except ImportError:  # pragma: no cover
    ZoneInfo = None

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
EVENTS_FILE = DATA / "events.json"
MANUAL_FILE = DATA / "演唱会数据补录表.xlsx"
LOG_FILE = DATA / "collection_log.json"

CN = ZoneInfo("Asia/Shanghai") if ZoneInfo else timezone(timedelta(hours=8))
WINDOW_DAYS = 60
USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/123.0 Safari/537.36"
)


def now_cn() -> datetime:
    return datetime.now(CN)


def now_utc_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")


def parse_dt(value):
    if not value:
        return None
    if isinstance(value, datetime):
        return value.replace(tzinfo=value.tzinfo or CN)
    text = str(value).strip()
    if not text:
        return None
    text = text.replace("Z", "+00:00")
    try:
        dt = datetime.fromisoformat(text)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=CN)
        return dt
    except ValueError:
        pass
    for fmt in ("%Y-%m-%d", "%Y/%m/%d", "%Y年%m月%d日"):
        try:
            return datetime.strptime(text, fmt).replace(tzinfo=CN)
        except ValueError:
            continue
    return None


def to_iso(value) -> str | None:
    dt = parse_dt(value)
    return dt.isoformat(timespec="seconds") if dt else None


def load_existing():
    if not EVENTS_FILE.exists():
        raise SystemExit(f"缺少基础数据文件：{EVENTS_FILE}")
    payload = json.loads(EVENTS_FILE.read_text(encoding="utf-8"))
    if not isinstance(payload, dict) or not isinstance(payload.get("events"), list):
        raise SystemExit("events.json 格式不正确")
    return payload


def stable_id(title: str) -> str:
    digest = hashlib.md5(title.encode("utf-8")).hexdigest()[:10]
    return f"manual-{digest}"


def parse_tags(value):
    if not value:
        return []
    if isinstance(value, (list, tuple)):
        return [str(x).strip() for x in value if str(x).strip()]
    text = str(value)
    parts = re.split(r"[,，、;；\s]+", text)
    return [p.strip() for p in parts if p.strip()]


def merge_manual_events(events: list) -> tuple[list, dict]:
    """合并人工补录演唱会表。"""
    if not MANUAL_FILE.exists():
        return events, {
            "name": "人工补录·演唱会",
            "status": "idle",
            "count": 0,
            "message": "未找到演唱会数据补录表。",
        }

    try:
        import openpyxl
    except ImportError:
        return events, {
            "name": "人工补录·演唱会",
            "status": "error",
            "count": 0,
            "message": "缺少 openpyxl，无法读取补录表。",
        }

    wb = openpyxl.load_workbook(MANUAL_FILE, data_only=True)
    ws = wb["演唱会补录表"] if "演唱会补录表" in wb.sheetnames else wb.worksheets[0]
    rows = list(ws.iter_rows(values_only=True))
    if not rows:
        return events, {
            "name": "人工补录·演唱会",
            "status": "error",
            "count": 0,
            "message": "补录表为空。",
        }

    headers = [str(h).strip() if h is not None else "" for h in rows[0]]
    by_title = {}
    for e in events:
        if isinstance(e, dict) and e.get("title"):
            by_title[str(e["title"]).strip()] = e

    added = 0
    updated = 0
    seen = set()

    for row in rows[1:]:
        raw = {headers[i]: row[i] for i in range(min(len(headers), len(row)))}
        title = str(raw.get("title") or "").strip()
        if not title:
            continue
        event_id = str(raw.get("id") or "").strip() or stable_id(title)
        seen.add(event_id)

        event = {
            "id": event_id,
            "title": title,
            "category": str(raw.get("category") or "concert").strip() or "concert",
            "start": to_iso(raw.get("start")),
            "end": to_iso(raw.get("end")),
            "address": str(raw.get("address") or "").strip(),
            "district": str(raw.get("district") or "").strip(),
            "venue": str(raw.get("venue") or "").strip(),
            "priceMin": raw.get("priceMin") if isinstance(raw.get("priceMin"), (int, float)) else None,
            "priceText": str(raw.get("priceText") or "").strip(),
            "summary": str(raw.get("summary") or "").strip() or f"{title}。具体场次与入场条件请以原始页面及主办方最新说明为准。",
            "tags": parse_tags(raw.get("tags")),
            "sourceName": str(raw.get("sourceName") or "人工补录").strip() or "人工补录",
            "sourceUrl": str(raw.get("sourceUrl") or "").strip(),
            "bookingUrl": str(raw.get("bookingUrl") or "").strip(),
            "updatedAt": now_utc_iso(),
            "posterUrl": str(raw.get("posterUrl") or "").strip(),
            "sourceDateText": str(raw.get("sourceDateText") or "").strip(),
            "dateNote": str(raw.get("dateNote") or "").strip(),
            "detailType": str(raw.get("detailType") or "").strip(),
        }
        if not event["start"]:
            continue

        existing = by_title.get(title)
        if existing:
            existing.update(event)
            updated += 1
        else:
            events.append(event)
            by_title[title] = event
            added += 1

    # 已填过的补录行若被删除，保留历史补录数据，避免误删
    source = {
        "name": "人工补录·演唱会",
        "status": "ok" if (added or updated or seen) else "idle",
        "count": len(seen),
        "message": f"读取补录表：新增 {added} 条，更新 {updated} 条。",
        "checkedAt": now_utc_iso(),
    }
    return events, source


def collect_douban(existing_ids: set, pages: int = 16) -> tuple[list, dict]:
    """读取豆瓣列表页；失败时返回空列表和错误状态。"""
    try:
        import requests
        from bs4 import BeautifulSoup
    except ImportError as exc:
        return [], {
            "name": "豆瓣同城·厦门",
            "status": "error",
            "count": 0,
            "message": f"缺少依赖：{exc}",
            "checkedAt": now_utc_iso(),
        }

    session = requests.Session()
    session.headers.update({
        "User-Agent": USER_AGENT,
        "Accept-Language": "zh-CN,zh;q=0.9",
    })

    found = 0
    detail_ok = 0
    detail_fail = 0
    added = []
    status = "partial"
    notes = []

    for page in range(pages):
        start = page * 15
        url = f"https://www.douban.com/location/xiamen/events/future?start={start}"
        try:
            resp = session.get(url, timeout=20)
        except Exception as exc:
            notes.append(f"第 {page + 1} 页请求失败：{type(exc).__name__}")
            continue

        if resp.status_code in (403, 429):
            notes.append(f"第 {page + 1} 页返回 {resp.status_code}，可能被限流")
            status = "partial"
            break
        if resp.status_code != 200:
            notes.append(f"第 {page + 1} 页返回 {resp.status_code}")
            continue

        soup = BeautifulSoup(resp.text, "html.parser")
        links = []
        for a in soup.select('a[href*="/event/"]'):
            href = a.get("href") or ""
            m = re.search(r"/event/(\d+)/", href)
            if not m:
                continue
            if href.startswith("//"):
                href = "https:" + href
            elif href.startswith("/"):
                href = "https://www.douban.com" + href
            title = a.get("title") or a.get_text(" ", strip=True)
            if not title:
                continue
            links.append((m.group(1), title.strip(), href))

        # 去重
        uniq = {}
        for event_id, title, href in links:
            uniq.setdefault(event_id, (title, href))

        for event_id, (title, href) in uniq.items():
            found += 1
            full_id = f"douban-{event_id}"
            if full_id in existing_ids or any(e.get("id") == full_id for e in added):
                continue

            parent = None
            for a in soup.select(f'a[href*="/event/{event_id}/"]'):
                parent = a.find_parent("li") or a.parent
                if parent:
                    break
            text = parent.get_text(" ", strip=True) if parent else ""

            start_iso = None
            date_match = re.search(r"(\d{1,2})月(\d{1,2})日", text)
            if date_match:
                year = now_cn().year
                month, day = int(date_match.group(1)), int(date_match.group(2))
                try:
                    dt = datetime(year, month, day, 12, 0, tzinfo=CN)
                    if dt < now_cn() - timedelta(days=45):
                        dt = dt.replace(year=year + 1)
                    start_iso = dt.isoformat(timespec="seconds")
                except ValueError:
                    start_iso = None

            if not start_iso:
                detail_fail += 1
                continue
            detail_ok += 1

            added.append({
                "id": full_id,
                "title": title,
                "category": "culture",
                "start": start_iso,
                "end": start_iso,
                "address": text[:180],
                "district": "",
                "venue": "",
                "priceMin": None,
                "priceText": "",
                "summary": f"{title}。时间、费用和入场条件请以原始活动页面为准。",
                "tags": ["豆瓣同城"],
                "sourceName": "豆瓣同城·厦门",
                "sourceUrl": href,
                "bookingUrl": href,
                "updatedAt": now_utc_iso(),
                "posterUrl": "",
                "sourceDateText": date_match.group(0) if date_match else "",
                "dateNote": "来源为列表页日期，具体场次请查看原始页面。",
                "detailType": "",
            })

    if found == 0 and not notes:
        status = "error"
        message = "列表页可访问，但未识别到活动链接，可能是页面结构变化。"
    elif detail_ok == 0 and found > 0:
        status = "partial"
        message = f"识别到 {found} 条链接，但没有新增可确定日期的活动；旧数据已保留。"
    else:
        status = "ok" if not notes else "partial"
        message = f"读取列表页发现 {found} 条链接，新增 {len(added)} 条；详情字段待人工核对。"

    if notes:
        message += "；" + "；".join(notes[:3])

    return added, {
        "name": "豆瓣同城·厦门",
        "status": status,
        "count": found,
        "message": message,
        "checkedAt": now_utc_iso(),
        "detailParsed": detail_ok,
        "detailSkipped": detail_fail,
    }


def filter_reasonable(events: list, window_start: datetime, window_end: datetime) -> list:
    kept = []
    for e in events:
        if not isinstance(e, dict) or not e.get("id") or not e.get("title"):
            continue
        start = parse_dt(e.get("start"))
        end = parse_dt(e.get("end") or e.get("start"))
        if not start or not end:
            # 保留旧数据中有价值的条目，避免采集失败导致数据减少
            kept.append(e)
            continue
        if end < window_start - timedelta(days=7):
            continue
        if start > window_end:
            continue
        kept.append(e)
    return kept


def main():
    payload = load_existing()
    events = list(payload.get("events", []))
    old_meta = payload.get("meta", {}) if isinstance(payload.get("meta"), dict) else {}

    now = now_cn()
    window_start = now.replace(hour=0, minute=0, second=0, microsecond=0)
    window_end = (window_start + timedelta(days=WINDOW_DAYS)).replace(hour=23, minute=59, second=59)

    existing_ids = {str(e.get("id")) for e in events if isinstance(e, dict) and e.get("id")}

    douban_events, douban_source = collect_douban(existing_ids)
    events.extend(douban_events)

    events, manual_source = merge_manual_events(events)
    events = filter_reasonable(events, window_start, window_end)

    # 去重，优先保留后面的条目（人工补录优先级最高）
    unique = {}
    for e in events:
        if isinstance(e, dict) and e.get("id"):
            unique[str(e["id"])] = e
    events = list(unique.values())

    sources = [douban_source, manual_source]
    # 保留旧来源记录，但标明本轮未重新抓取
    for old in old_meta.get("sources", []):
        if not isinstance(old, dict):
            continue
        name = old.get("name", "")
        if any(s.get("name") == name for s in sources):
            continue
        sources.append({
            "name": name,
            "status": old.get("status", "idle"),
            "count": old.get("count", 0),
            "message": "本轮未重新抓取，沿用上次记录。",
            "checkedAt": old.get("checkedAt", ""),
        })

    meta = {
        "collectedAt": now_utc_iso(),
        "lastSuccessAt": now_utc_iso(),
        "lastAttemptAt": now_utc_iso(),
        "windowStart": window_start.isoformat(timespec="seconds"),
        "windowEnd": window_end.isoformat(timespec="seconds"),
        "sources": sources,
        "refreshing": False,
        "total": len(events),
        "timezone": "Asia/Shanghai",
        "coverage": "公开来源中已收录、日期明确且与未来两个月相交的厦门活动；非全市全量，非实时票务库存。",
        "refreshIntervalHours": 6,
        "automation": "GitHub Actions + GitHub Pages",
    }

    output = dict(payload)
    output["events"] = events
    output["meta"] = meta

    EVENTS_FILE.write_text(json.dumps(output, ensure_ascii=False, indent=2), encoding="utf-8")
    LOG_FILE.write_text(json.dumps({
        "runAt": now_utc_iso(),
        "total": len(events),
        "douban": douban_source,
        "manual": manual_source,
    }, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"完成：{len(events)} 条活动")
    print(f"豆瓣：{douban_source['status']} - {douban_source['message']}")
    print(f"人工补录：{manual_source['status']} - {manual_source['message']}")


if __name__ == "__main__":
    main()
