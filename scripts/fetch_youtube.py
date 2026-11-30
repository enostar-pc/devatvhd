import urllib.request
import xml.etree.ElementTree as ET
import json
import os

CHANNEL_ID = "UCtqDOPTpuo7Yoi2sGiqGxqQ"
RSS_URL = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"

def fetch_youtube_feed():
    print(f"Fetching official YouTube RSS feed: {RSS_URL}")
    req = urllib.request.Request(
        RSS_URL,
        headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
    )
    
    try:
        with urllib.request.urlopen(req, timeout=15) as response:
            xml_data = response.read()
            root = ET.fromstring(xml_data)

            # Namespaces used by YouTube RSS
            namespaces = {
                'atom': 'http://www.w3.org/2005/Atom',
                'yt': 'http://www.youtube.com/xml/schemas/2015',
                'media': 'http://search.yahoo.com/mrss/'
            }

            channel_title = root.find('atom:title', namespaces)
            channel_name = channel_title.text if channel_title is not None else "DEVA TV"

            videos = []
            for entry in root.findall('atom:entry', namespaces):
                vid_el = entry.find('yt:videoId', namespaces)
                title_el = entry.find('atom:title', namespaces)
                published_el = entry.find('atom:published', namespaces)
                media_group = entry.find('media:group', namespaces)
                
                desc = ""
                thumb_url = ""
                if media_group is not None:
                    desc_el = media_group.find('media:description', namespaces)
                    if desc_el is not None and desc_el.text:
                        desc = desc_el.text.strip()
                    thumb_el = media_group.find('media:thumbnail', namespaces)
                    if thumb_el is not None:
                        thumb_url = thumb_el.get('url', '')

                if vid_el is not None and vid_el.text:
                    vid_id = vid_el.text
                    title = title_el.text if title_el is not None else "Deva TV Video"
                    if not thumb_url:
                        thumb_url = f"https://i.ytimg.com/vi/{vid_id}/maxresdefault.jpg"

                    videos.append({
                        "id": vid_id,
                        "title": title,
                        "url": f"https://www.youtube.com/watch?v={vid_id}",
                        "embedUrl": f"https://www.youtube-nocookie.com/embed/{vid_id}",
                        "thumbnail": thumb_url,
                        "published": published_el.text if published_el is not None else "",
                        "description": desc[:160] + "..." if len(desc) > 160 else desc
                    })

            print(f"Successfully fetched {len(videos)} latest programs from YouTube feed for {channel_name}!")
            for v in videos[:6]:
                print(f"• [{v['id']}] {v['title']}")

            output = {
                "channelId": CHANNEL_ID,
                "channelHandle": "@devatvin",
                "channelName": channel_name,
                "lastUpdated": urllib.request.format_date_time() if hasattr(urllib.request, 'format_date_time') else "",
                "videos": videos
            }

            os.makedirs("src/config", exist_ok=True)
            with open("src/config/youtubeVideos.json", "w", encoding="utf-8") as f:
                json.dump(output, f, indent=2, ensure_ascii=False)
            print("Wrote output to src/config/youtubeVideos.json")
            return output
    except Exception as e:
        print("Error fetching YouTube feed:", e)
        return None

if __name__ == "__main__":
    fetch_youtube_feed()
