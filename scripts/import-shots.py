#!/usr/bin/env -S python3 -I
"""把 Android 仓库截图流水线的产物导入官网，深浅两套一起换。

    python3 scripts/import-shots.py <readme-screenshots 产物的解压目录>

产物来自 lingion/sleepy 的 GitHub Actions「README Screenshots」：浅色图在根目录，深色图同名放在 dark/。
导入后文件名是 <原名>-light.png 和 <原名>-dark.png。手机长图只留首屏，这样各张图比例一致。
任何一张缺失或尺寸不对就整体不写入，避免官网混进新旧两套图。
"""
import sys
from pathlib import Path

from PIL import Image

DEST = Path(__file__).resolve().parent.parent / "src" / "assets" / "screenshots"
PHONE = (1080, 2209)
# 官网用到的图。增删时同步 tests/assets.test.ts 和引用它的组件。
SHOTS = {
    "01-schedule-week": PHONE,
    "02-schedule-grid": PHONE,
    "03-today": PHONE,
    "04-mine": PHONE,
    "08-course-detail": PHONE,
    "09-manage": PHONE,
    "11-theme": PHONE,
    "22-reminder": PHONE,
    "25-schools": PHONE,
    "26-import-preview": PHONE,
    "28-holiday": PHONE,
    "31-conflict-fold": PHONE,
    "33-tablet": (2560, 1432),
    "widget-today": (1200, 704),
    "widget-twoday": (1200, 824),
    "widget-weekgrid": (1520, 2160),
    "widget-weeklist": (1520, 680),
    "widget-weekview": (1520, 680),
}


def main() -> int:
    if len(sys.argv) != 2:
        print(__doc__)
        return 2
    src = Path(sys.argv[1])
    ready, problems = [], []
    for name, (width, height) in SHOTS.items():
        for theme, folder in (("light", src), ("dark", src / "dark")):
            path = folder / f"{name}.png"
            if not path.is_file():
                problems.append(f"缺少 {path}")
                continue
            # 小组件圆角外是透明的，保留透明通道；手机图没有透明内容，去掉通道减小体积。
            image = Image.open(path)
            if image.mode != "RGBA" or image.getextrema()[3][0] == 255:
                image = image.convert("RGB")
            too_short = image.height < height
            wrong_height = (width, height) != PHONE and image.height != height
            if image.width != width or too_short or wrong_height:
                problems.append(f"{path} 尺寸 {image.size}，应为 {width}×{height}")
                continue
            ready.append((image.crop((0, 0, width, height)), DEST / f"{name}-{theme}.png"))
    if problems:
        print("没有写入任何文件：", *problems, sep="\n")
        return 1
    DEST.mkdir(parents=True, exist_ok=True)
    for image, path in ready:
        image.save(path, optimize=True)
    print(f"已写入 {len(ready)} 张到 {DEST}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
