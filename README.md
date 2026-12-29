# 08_农病实验

**农病实验 · 认病复习网页**（2026-12-25；2026-12-29 增补实验切片照片）——源自 `C:\Users\xrkseek\Desktop\123\` 的 76 张课件幕拍照片（实验七 茄科、实验一 水稻、实验二/三 麦类、实验四/五 玉米、实验五 葫芦科），并并入 `C:\Users\xrkseek\Desktop\实验照片\` 的实验切片照片。

**在线**：https://xrkseek.github.io/nongbing-shibi/ （GitHub Pages，发布目录 `../_gh_publish_nongbing/`）

## 文件

| 文件 | 内容 |
|---|---|
| `农病实验_认病复习.html` | 网页：看图（**双步刷题** / 过图）+ 速查表 + 切片图 + **只刷这些（报告册 37 图）** + 错题本 + 附录 |
| `sw.js` | Service Worker（页面网络优先、图片缓存优先；安装时预缓存页面本身） |
| `img/` | 94 张**无字题图**（刷题时看；课件文字已抹白，裁到幻灯片亮区） |
| `orig/` | 94 张**带字原图**（展开 / 速查表里看） |
| `slice/` | **124 张有字实验切片原图**（有 OCR 结果的保留；长边 1100px，JPEG q82） |
| `slice_clean/` | **124 张无字切片**（LaMa 无痕去字，保留显微背景；与 slice/ 同名同尺寸） |
| `report/` | **报告册结果页用图 13 张**（从现有 PPT 截图裁出；其余 24 图直接复用 slice_clean/ + slice/） |
| `appx/` | 25 页**附录**（速查表底部）：总览页 / 比较表 / 实验六 病原菌鉴定方案 / 茄科其它病毒病示例 |
| `未用图片/` | 52 块没进网页的 slide block ＋ `为什么不用.md` |
| `使用说明.txt` | 怎么用 |
| `build/` | 生成脚本 + `_src/`（用到的 slide block + textless + OCR 结果） |

## 数据规模

- **60 种病害 · 94 张题图**（症状 70 + 病原 24；同一病害有多张症状页的编 1、2…）
  - 茄科 12 · 水稻 9 · 麦类 13 · 玉米及杂粮 15 · 葫芦科 11
- **实验切片 124 张（每张均有有字原图 + 无字版）**：覆盖 37 个病害卡片（小麦锈病 12、小麦白粉病 10、小麦普通腥黑穗病 7…）
  - 其中 2 张是「实验补充」：水稻粒黑粉病（腥黑粉菌）、小麦矮腥黑穗病——本次切片里有，但 60 题卡里没有对应病害；以补充块显示，不增题卡
- **76 张照片 → 171 个 slide block** = 94 题卡 + 25 附录 + 52 未用（见 `未用图片/为什么不用.md`）
- 要点 = 课件原句 + 「补：」教材补充
- 预取图片 **474 张**（94 无字 + 94 带字 + 25 附录 + 124 有字切片 + 124 无字切片 + 13 报告图裁剪）

## 实验切片图（不增加题量）

- **刷题 / 过图**：打开题卡时 PPT 正下方常显**无字切片**（大图、横向滚动）；两步答完 / 过图展开后自动切为**有字原图**（和 PPT 题图 → 带字原图一致）。
- **切片图页签**：全部 124 张切片集中展示，可按类别浏览，一键切换「有字切片 / 无字切片」。
- **速查表**：每张病害卡片的原课件图下方列出有字切片原图；搜索框也能搜切片标题（如 `吸器`、`夏孢子`、`冬孢子`）。
- **无字切片**：OCR 框 + 局部背景差做笔画遮罩，LaMa 无痕修复；保留显微背景（残留小痕迹不细修）。
- 切片 OCR：RapidOCR 全量 212 张 → 有病害/病原标签文字的 **124 张保留**；88 张无文字或只识别出噪点的源照片已删到回收站。
- 保留清单见 `build/slices.json`（`slices` 按病害 key 归档；`cap` 为 OCR 标题人工/规则清理；`ex` 标记 2 个实验补充组）。
- 原图筛选脚本：`../tools/merge_work/`（`ocr_exp_photos.py` → `build_slice_assets.py` → `filter_photos.py` / `delete_no_ocr.ps1`）。

## 只刷这些（报告册 37 图）

- 顶栏「只刷这些」页签：实验一～九结果页共 **37 图**（33 手绘 + 4 贴图），按实验分组。
- 默认遮住答案（点图显示名称 / 要点，再点收起）；上方可一键「全部显示 / 全部遮住（背）」。
- 范围见 `build/report_data.py`；报告册缺图的 13 张（玉米灰斑、分子电泳图、葫芦科 / 茄科线图等）由 `build/build_report_assets.py` 从现有 PPT 截图裁出到 `report/`。不改原 94 题卡和 124 张切片。

## 刷题规则 / 错题本

- **双步单选**：第一步选病害名（4 选 1）→ 第二步选病原菌中文名（4 选 1）。
  第一步选完**不会显示病原答案，也不会显示带字原图**；第二步选完才显示完整答案（病害名 + 病原菌中文名/拉丁名 + 症状/病原要点）和带字原图；切片图在 PPT 下方常显：未答为无字版，答完自动切有字原图。
- **计分**：两道都选对才算这题对；第一或第二步任一步选错都进错题本，并标记错在病害 / 病原 / 两步都错。
- **错题本**：按图卡 id 存 `localStorage['nb_wrong_v1']`（`{n, d, p, t}`）；两步全对时自动移出。
  顶栏「错题本」页签可看列表、只刷错题、只刷这一张、清空；地址 hash 支持 `#wrong`。

## 重建

```powershell
cd 08_农病实验\build
python build_assets.py    # _src/blocks + _src/textless → img/ orig/ appx/ + assets.json
python prune_assets.py    # 删掉不在题卡里的旧图（换名/多图后残留的孤儿）
python build_html.py      # disease_data.py + assets.json + slices.json → 农病实验_认病复习.html
python test_playwright.py # 回归（Edge headless：双步刷题 / 过图 / 速查表 / 错题本，无 console 报错）
python test_qa.py         # QA（病害+病原选项审计 + 第一步不泄题 + 全对走查 + 错题本持久化 + 手机 390×844 视口）
python test_slices.py     # 切片图回归（无字/有字切换、PPT 正下方常显、集中页签、搜索、手机 390×844）
```

- `disease_data.py`：60 种病害（病害名 / 病原中文+拉丁 / 要点 / block 映射，`sick`、`patho` 可为 str 或 list）
- `appendix.py`：25 页附录清单
- `slices.json`：124 张切片的网页清单（有字/无字同文件名；由 `tools/merge_work/build_slice_assets.py` 生成）
- `_src/`：`split.py`（76 张照片 → slide block，行投影切手机截图）、`ocr_all.py`（RapidOCR 全量 OCR）、`mk_textless.py`（OCR 框涂白 → 无字版）

## 发布（GitHub Pages）

- 发布目录 `../_gh_publish_nongbing/`：同一份 html（+ `index.html`）、`sw.js`、`img/`、`orig/`、`slice/`、`slice_clean/`、`report/`、`appx/`、`.nojekyll`、`README.md`、`使用说明.txt`
- 改完重建后：拷文件进发布目录 → `git add -A && git commit && git -c http.proxy=http://127.0.0.1:7897 push origin main`
