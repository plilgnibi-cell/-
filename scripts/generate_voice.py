import asyncio
from pathlib import Path

import edge_tts
from mutagen.mp3 import MP3


ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = ROOT / "remotion" / "public" / "audio"
VOICE = "ar-IQ-BasselNeural"
RATE_STEPS = ("+0%", "+5%", "+10%", "+15%")

SEGMENTS = (
    ("intro", "تؤجل كل شيء؟ جرّب هذا.", 82),
    ("rule", "إذا كانت المهمة تأخذ أقل من دقيقتين، أنجزها الآن.", 112),
    ("bed", "رتّب سريرك.", 50),
    ("message", "رد على رسالة قصيرة.", 50),
    ("cup", "اغسل كوبك.", 50),
    ("big-task", "والمهمة الكبيرة؟ ابدأ بها دقيقتين فقط.", 84),
    ("ending", "احفظ الفيديو وأرسله لصديق يؤجل دائماً.", 110),
)

FPS = 30
SAFETY_MARGIN_SECONDS = 0.08


async def synthesize_segment(name: str, text: str, max_frames: int) -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    target = OUTPUT_DIR / f"{name}.mp3"
    limit_seconds = max_frames / FPS - SAFETY_MARGIN_SECONDS

    for rate in RATE_STEPS:
        temporary = OUTPUT_DIR / f"{name}-{rate[1:-1]}.mp3"
        await edge_tts.Communicate(text, VOICE, rate=rate).save(str(temporary))
        duration = MP3(temporary).info.length
        print(f"{name}: {duration:.2f}s at {rate}")
        if duration <= limit_seconds:
            temporary.replace(target)
            return
        temporary.unlink()

    raise RuntimeError(
        f"Speech segment {name!r} exceeds its {limit_seconds:.2f}s timing window "
        f"even at {RATE_STEPS[-1]}."
    )


async def main() -> None:
    for segment in SEGMENTS:
        await synthesize_segment(*segment)


if __name__ == "__main__":
    asyncio.run(main())
