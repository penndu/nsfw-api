# nsfw-api Dependabot 漏洞报告 · 22 条结构化清单（2026-12-06）

## 数据来源与口径

| 项 | 说明 |
|---|---|
| 报告 | GitHub → penndu/nsfw-api → Security → Dependabot alerts（Open 22 / Closed 91），2026-12-06 浏览器登录态读取 |
| 等级/标题/告警编号 | 取自 GitHub 告警列表 |
| GHSA/CVE/受影响版本/修复版本/危害原文 | 取自 GitHub Advisory Database，经本地 `yarn audit --json` 解析，按标题匹配 |
| 验证方式 | **报告未提供**。22 条均无验证步骤字段，统一标注缺失，不推断 |
| 排序 | 按 GitHub 报告顺序（告警编号），Critical 优先 |
| 状态 | cross-spawn 2 条**已修复**（7.0.6→7.1.2，见 SECURITY.md）；tar 20 条**接受风险**（无可达攻击路径，升级破坏构建） |

## 风险总览（高 → 低）

| 序 | Alert | 等级 | 状态 | 包 | 漏洞标题 | GHSA / CVE |
|---:|---:|---|---|---|---|---|
| 1 | #112 | critical | 已修复 | `cross-spawn` | cross-spawn: Command injection on Windows when spawning batch files | GHSA-ghv9-86vm-4v8m / CVE-2026-137199 |
| 2 | #123 | high | 已修复 | `cross-spawn` | cross-spawn: Argument injection on Windows via backslashes before a do | GHSA-m6qr-m48x-3xhh / CVE-2026-137198 |
| 3 | #118 | high | 接受风险 | `tar` | node-tar: Newline injection in PAX extended-header records enables ent | GHSA-mpg7-vg3p-wc3m / CVE-2026-140238 |
| 4 | #108 | high | 接受风险 | `tar` | node-tar: Symlink linkpath containment bypass via entry paths ending i | GHSA-jmj2-9c5q-vw73 / CVE-2026-140245 |
| 5 | #114 | high | 接受风险 | `tar` | node-tar: SymbolicLink extraction escapes the extraction directory on  | GHSA-hqgx-p3r3-2cfg / CVE-2026-140246 |
| 6 | #113 | high | 接受风险 | `tar` | node-tar: Symlink linkpath escape check is lexical: '..' after an in-a | GHSA-gvrf-jx37-rjv5 / CVE-2026-140247 |
| 7 | #107 | high | 接受风险 | `tar` | node-tar: Symlink containment bypass via chained symlinks lets tar.x() | GHSA-3wwj-8j6r-q339 / CVE-2026-140250 |
| 8 | #106 | high | 接受风险 | `tar` | node-tar: Symlink target escapes the extraction directory through an i | GHSA-4pf9-5fpx-xmr6 / CVE-2026-140249 |
| 9 | #115 | high | 接受风险 | `tar` | node-tar: Symlink containment bypass via nested symlink + '..' (lexica | GHSA-mhqm-9wj8-w7r4 / CVE-2026-140244 |
| 10 | #109 | high | 接受风险 | `tar` | node-tar parses PAX extended headers by newline-splitting instead of l | GHSA-rgjp-p5j7-w36x / CVE-2026-140235 |
| 11 | #119 | high | 接受风险 | `tar` | node-tar: Archive framing differential from PAX size still being appli | GHSA-qv2w-fc3h-pm27 / CVE-2026-140236 |
| 12 | #117 | high | 接受风险 | `tar` | node-tar: Global PAX extended header injects attacker-controlled linkp | GHSA-ffhw-4r4q-5cwv / CVE-2026-140239 |
| 13 | #104 | high | 接受风险 | `tar` | node-tar: Nested symlink target can escape node-tar extraction root | GHSA-6wwr-g865-f46r / CVE-2026-140248 |
| 14 | #110 | high | 接受风险 | `tar` | node-tar: Non-finite PAX size (Infinity) bypasses validation, causing  | GHSA-ph3c-p786-j4rp / CVE-2026-140242 |
| 15 | #116 | high | 接受风险 | `tar` | node-tar: A small archive exhausts memory or CPU through path-reservat | GHSA-7c32-79xj-j3jp / CVE-2026-140240 |
| 16 | #105 | high | 接受风险 | `tar` | node-tar crashes the process with an uncaught exception on a 4-byte zs | GHSA-72fp-85cc-g945 / CVE-2026-140241 |
| 17 | #122 | high | 接受风险 | `tar` | node-tar PathReservations.getDirs() quadratic memory amplification via | GHSA-xm6h-2993-3ch9 / CVE-2026-140230 |
| 18 | #120 | high | 接受风险 | `tar` | node-tar: Incomplete NUL-byte truncation in ustar, GNU, and PAX names  | GHSA-wpwg-r92p-fjjh / CVE-2026-140234 |
| 19 | #121 | high | 接受风险 | `tar` | node-tar: Decompression within the ratio limit is buffered in memory w | GHSA-9hmx-4f52-v64x / CVE-2026-140231 |
| 20 | #103 | high | 接受风险 | `tar` | node-tar async extraction deadlocks permanently when an entry's linkpa | GHSA-98v3-7xjr-fg83 / CVE-2026-140251 |
| 21 | #102 | high | 接受风险 | `tar` | node-tar UnpackSync never completes sync-stream extraction after any f | GHSA-25mm-r35j-6hgm / CVE-2026-140252 |
| 22 | #111 | moderate | 接受风险 | `tar` | node-tar: ReadEntry pending PAX size reapplication permits metadata-bo | GHSA-p96f-8xj2-g85p / CVE-2026-140237 |

---

### 1. Alert #112 · GHSA-ghv9-86vm-4v8m / CVE-2026-137199

**cross-spawn: Command injection on Windows when spawning batch files**

| 字段 | 内容 |
|---|---|
| 风险等级 | critical（GitHub 报告提供） |
| 名称/编号 | Alert #112；GHSA-ghv9-86vm-4v8m；CVE-2026-137199；advisory：https://github.com/advisories/GHSA-ghv9-86vm-4v8m |
| 影响范围 | 包 `cross-spawn` (npm)，受影响版本 `>=7.0.0 <7.1.0`；本项目安装版本 `7.0.6`；依赖路径：`eslint>cross-spawn` |
| 潜在危害 | On Windows, `cross-spawn` runs commands that aren't executables (`.exe` or `.com`), such as batch files (`.bat` or `.cmd`), through `cmd.exe`, and escapes the command and its arguments for it.  A batch file that forwards its arguments, e.g. with `%*`, makes `cmd.exe` parse them a second time. `cross …（节选）（Advisory 原文节选） |
| 触发条件 | **报告未提供独立触发条件** |
| 修复建议 | 修复版本 `>=7.1.0`；Advisory 补丁说明：This is fixed in `7.1.0` and `6.0.7`. Batch file arguments are now escaped with double quotes, like Rust does since the BatBadBut vulnerability (CVE-2024-24576), `%` is neutralized, `cmd.exe` runs with `/e:on /v:off`, batch files are detected after stripping trailing dots and spaces, and line breaks …（节选）（节选） |
| 验证方式 | **报告未提供**。处置后本地 `yarn audit` 中 cross-spawn advisory 数 = 0；`yarn build` 与冒烟测试通过（见交付说明） |

### 2. Alert #123 · GHSA-m6qr-m48x-3xhh / CVE-2026-137198

**cross-spawn: Argument injection on Windows via backslashes before a double quote**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #123；GHSA-m6qr-m48x-3xhh；CVE-2026-137198；advisory：https://github.com/advisories/GHSA-m6qr-m48x-3xhh |
| 影响范围 | 包 `cross-spawn` (npm)，受影响版本 `>=7.0.4 <7.1.0`；本项目安装版本 `7.0.6`；依赖路径：`eslint>cross-spawn` |
| 潜在危害 | On Windows, when `cross-spawn` runs a command through `cmd.exe`, it quotes each argument and doubles the backslashes that precede a double quote or the end of the argument, so that they aren't taken as escaping the quote.  Since `7.0.4`, `7.0.5` and `6.0.6`, which changed the regular expressions to …（节选）（Advisory 原文节选） |
| 触发条件 | **报告未提供独立触发条件** |
| 修复建议 | 修复版本 `>=7.1.0`；Advisory 补丁说明：This is fixed in `7.1.0` and `6.0.7`, which escape backslashes with a loop that handles any number of them in linear time.（节选） |
| 验证方式 | **报告未提供**。处置后本地 `yarn audit` 中 cross-spawn advisory 数 = 0；`yarn build` 与冒烟测试通过（见交付说明） |

### 3. Alert #118 · GHSA-mpg7-vg3p-wc3m / CVE-2026-140238

**node-tar: Newline injection in PAX extended-header records enables entry-attribute forgery (path overwrite → npm postinstall RCE on Windows)**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #118；GHSA-mpg7-vg3p-wc3m；CVE-2026-140238；advisory：https://github.com/advisories/GHSA-mpg7-vg3p-wc3m |
| 影响范围 | 包 `tar` (npm)，受影响版本 `<8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | An attacker who controls part of the material being archived (e.g. a filename committed into a directory of a legitimate package) or who crafts an archive directly can forge the PAX attributes of extracted entries. The highest-impact use is forging an entry's `path`:  - **Direct node-tar use without …（节选）（Advisory 原文节选） |
| 触发条件 | ## Affected versions All versions up to and including 7.5.22 (reproduced on current `main`, commit `2a22bfc`).  ## Root cause (two complementary bugs)  **Extraction side — `src/pax.ts` `parseKV` (primary):** the PAX body is split on `\n` and each line is validated only by a per-line self-consistency …（节选）（Advisory 原文节选） |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 4. Alert #108 · GHSA-jmj2-9c5q-vw73 / CVE-2026-140245

**node-tar: Symlink linkpath containment bypass via entry paths ending in '/.'**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #108；GHSA-jmj2-9c5q-vw73；CVE-2026-140245；advisory：https://github.com/advisories/GHSA-jmj2-9c5q-vw73 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>=7.5.5 <8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | A crafted archive can create a symlink pointing outside the extraction directory using default options and without any warning.  `node-tar`'s own subsequent entries cannot follow the link — `mkdir` refuses symlink parents and file writes use `O_NOFOLLOW` — so the outside write is **consumer-mediated …（节选）（Advisory 原文节选） |
| 触发条件 | **报告未提供独立触发条件** |
| 修复建议 | 修复版本 `>=8.0.0`；Advisory 补丁说明：```ts const base = path.posix.dirname(normalize(entry.path)) ```  Using the same base the filesystem will use makes the check and the write agree. Verified against a 1,464-pair property corpus: 300 buggy pairs rejected, 0 legitimate pairs rejected, 0 new accepts; 677 existing tests pass.（节选） |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 5. Alert #114 · GHSA-hqgx-p3r3-2cfg / CVE-2026-140246

**node-tar: SymbolicLink extraction escapes the extraction directory on non-Windows hosts via a backslash separator differential**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #114；GHSA-hqgx-p3r3-2cfg；CVE-2026-140246；advisory：https://github.com/advisories/GHSA-hqgx-p3r3-2cfg |
| 影响范围 | 包 `tar` (npm)，受影响版本 `<8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | Arbitrary file read / extraction-containment escape (CWE-22 / CWE-59). A malicious tarball (for example an npm package, or any user-uploaded or third-party archive) extracted with default options plants a symlink that resolves to an arbitrary host path on the same filesystem. Any consumer that then …（节选）（Advisory 原文节选） |
| 触发条件 | Root cause is a separator-handling difference between the containment CHECK and the symlink CREATE.  In Unpack[STRIPABSOLUTEPATH] (src/unpack.ts), the symlink linkpath is split for the ".." containment check AFTER stripped.replaceAll(/\\/g, '/') — i.e. "\" is treated as a path separator when countin …（节选）（Advisory 原文节选） |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 6. Alert #113 · GHSA-gvrf-jx37-rjv5 / CVE-2026-140247

**node-tar: Symlink linkpath escape check is lexical: '..' after an in-archive symlink creates symlinks outside the extraction directory**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #113；GHSA-gvrf-jx37-rjv5；CVE-2026-140247；advisory：https://github.com/advisories/GHSA-gvrf-jx37-rjv5 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `<8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | **报告未提供独立危害描述** |
| 触发条件 | **报告未提供独立触发条件** |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 7. Alert #107 · GHSA-3wwj-8j6r-q339 / CVE-2026-140250

**node-tar: Symlink containment bypass via chained symlinks lets tar.x() create links that resolve outside the extraction directory (regression since 7.5.5)**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #107；GHSA-3wwj-8j6r-q339；CVE-2026-140250；advisory：https://github.com/advisories/GHSA-3wwj-8j6r-q339 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>=7.5.5 <8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | **Vulnerability type:** link following and path traversal in archive extraction (CWE-59, CWE-22). With default options, `tar.x()` creates a symlink inside the extraction directory that resolves outside it, up to `/`. This breaks the README's documented guarantee for `SymbolicLink` entries.  **Who is …（节选）（Advisory 原文节选） |
| 触发条件 | **报告未提供独立触发条件** |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 8. Alert #106 · GHSA-4pf9-5fpx-xmr6 / CVE-2026-140249

**node-tar: Symlink target escapes the extraction directory through an in-archive symlink chain**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #106；GHSA-4pf9-5fpx-xmr6；CVE-2026-140249；advisory：https://github.com/advisories/GHSA-4pf9-5fpx-xmr6 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>=7.5.5 <8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | An attacker who supplies a tarball can make tar.x() with default options leave symlinks inside the extraction directory that point to any path on the system. tar itself does not write through them, but any later read or write of the extracted files by the application follows them: the PoC overwrites …（节选）（Advisory 原文节选） |
| 触发条件 | x/        Directory x/y   ->  ..                    (resolves to cwd: allowed) l     ->  x/y/../secret.txt     (checked as cwd/x/secret.txt; really cwd/../secret.txt)   - [STRIPABSOLUTEPATH] validates the lexically normalized linkpath, x/secret.txt, which is inside cwd.  - [SYMLINK] runs ENSURE_NO_S …（节选）（Advisory 原文节选） |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 9. Alert #115 · GHSA-mhqm-9wj8-w7r4 / CVE-2026-140244

**node-tar: Symlink containment bypass via nested symlink + '..' (lexical linkpath check)**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #115；GHSA-mhqm-9wj8-w7r4；CVE-2026-140244；advisory：https://github.com/advisories/GHSA-mhqm-9wj8-w7r4 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `<8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | node-tar checks that a symlink's target stays inside `cwd`, but the check is lexical. It runs `path.resolve(dirname, linkpath)`, which collapses `..` without following symlinks. Entry 1 `s1 -> .` is accepted because its target is cwd. Entry 2 `s2 -> s1/../secret.txt` resolves lexically to `<cwd>/sec …（节选）（Advisory 原文节选） |
| 触发条件 | **报告未提供独立触发条件** |
| 修复建议 | 修复版本 `>=8.0.0`；Advisory 补丁说明：Validate the symlink target on the real filesystem. Walk its components with lstat (as ENSURE_NO_SYMLINK does for entry paths) and reject a `..` that follows a symlink component, or resolve the existing prefix with realpath before the containment check.  Reported by Zachariah Mithani (zachariah@aplo …（节选）（节选） |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 10. Alert #109 · GHSA-rgjp-p5j7-w36x / CVE-2026-140235

**node-tar parses PAX extended headers by newline-splitting instead of length-delimiting, causing record dropping and forged-field injection**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #109；GHSA-rgjp-p5j7-w36x；CVE-2026-140235；advisory：https://github.com/advisories/GHSA-rgjp-p5j7-w36x |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>=7.5.0 <8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | Integrity via cross-implementation divergence. A single attacker-controlled filename in a directory that a victim archives with any length-compliant packer (GNU tar, bsdtar, Python tarfile), later extracted or listed by a node-tar consumer, or simply a hand-crafted archive, makes node-tar assign an …（节选）（Advisory 原文节选） |
| 触发条件 | Validated on source main @ 2a22bfc and against the published npm package `tar@7.5.22`, Node v24.19.0, compared with GNU tar 1.35 and Python 3.13.  ```bash # create files whose names embed a newline + a forged record tail, pack with a compliant packer python3 - <<'EOF' import os; d='/tmp/paxnl/src'; …（节选）（Advisory 原文节选） |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 11. Alert #119 · GHSA-qv2w-fc3h-pm27 / CVE-2026-140236

**node-tar: Archive framing differential from PAX size still being applied to GNU/PAX meta entries via ReadEntry and related size/precedence inconsistencies**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #119；GHSA-qv2w-fc3h-pm27；CVE-2026-140236；advisory：https://github.com/advisories/GHSA-qv2w-fc3h-pm27 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `<8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | An attacker who supplies an archive can make node-tar see different entries from other tar tools, for example a scanner or policy check run before extraction. A file the check didn't see can then be extracted. VULN-004 lets the meta-entry memory limit be exceeded. VULN-003 carries the inconsistency …（节选）（Advisory 原文节选） |
| 触发条件 | | # | Issue | Location | Default options | |---|---|---|---| | VULN-001 | `ReadEntry` applies `ex`/`gex` `size` to meta entries, and the parser uses it to frame the meta body. This is what GHSA-vmf3 meant to prevent, through a different code path | `src/read-entry.ts:105-110` → `src/parse.ts:241,246 …（节选）（Advisory 原文节选） |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 12. Alert #117 · GHSA-ffhw-4r4q-5cwv / CVE-2026-140239

**node-tar: Global PAX extended header injects attacker-controlled linkpath into tar.Parser entries, bypassing strict-mode validation**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #117；GHSA-ffhw-4r4q-5cwv；CVE-2026-140239；advisory：https://github.com/advisories/GHSA-ffhw-4r4q-5cwv |
| 影响范围 | 包 `tar` (npm)，受影响版本 `<8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | **报告未提供独立危害描述** |
| 触发条件 | **报告未提供独立触发条件** |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 13. Alert #104 · GHSA-6wwr-g865-f46r / CVE-2026-140248

**node-tar: Nested symlink target can escape node-tar extraction root**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #104；GHSA-6wwr-g865-f46r；CVE-2026-140248；advisory：https://github.com/advisories/GHSA-6wwr-g865-f46r |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>=7.5.22 <8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | **报告未提供独立危害描述** |
| 触发条件 | **报告未提供独立触发条件** |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 14. Alert #110 · GHSA-ph3c-p786-j4rp / CVE-2026-140242

**node-tar: Non-finite PAX size (Infinity) bypasses validation, causing extraction entry loss and an uncaught exception when re-packing**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #110；GHSA-ph3c-p786-j4rp；CVE-2026-140242；advisory：https://github.com/advisories/GHSA-ph3c-p786-j4rp |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>=7.0.0 <7.5.24`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | **报告未提供独立危害描述** |
| 触发条件 | **报告未提供独立触发条件** |
| 修复建议 | 修复版本 `>=7.5.24` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 15. Alert #116 · GHSA-7c32-79xj-j3jp / CVE-2026-140240

**node-tar: A small archive exhausts memory or CPU through path-reservation bookkeeping**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #116；GHSA-7c32-79xj-j3jp；CVE-2026-140240；advisory：https://github.com/advisories/GHSA-7c32-79xj-j3jp |
| 影响范围 | 包 `tar` (npm)，受影响版本 `<8.0.2`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | Any service that extracts untrusted archives with the default async API can be made to exhaust memory or CPU, and crash, by a very small upload (VULN-002, VULN-023). The others raise memory use in long-running or large extractions.（Advisory 原文节选） |
| 触发条件 | | # | Issue | Location | Default options | |---|---|---|---| | VULN-002 | `linkpath` has no depth or length bound and is reserved for every entry type. `getDirs` cost is quadratic in its length, so an archive of a few hundred bytes compressed aborts the Node process | `src/path-reservations.ts:25-38 …（节选）（Advisory 原文节选） |
| 修复建议 | 修复版本 `>=8.0.2` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 16. Alert #105 · GHSA-72fp-85cc-g945 / CVE-2026-140241

**node-tar crashes the process with an uncaught exception on a 4-byte zstd magic header when the Node runtime lacks native zstd**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #105；GHSA-72fp-85cc-g945；CVE-2026-140241；advisory：https://github.com/advisories/GHSA-72fp-85cc-g945 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>=7.5.22 <8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | Availability-only denial of service via process crash. Four attacker-controlled bytes, with no tar structure, kill any pipeline on an affected Node runtime that lists or extracts an attacker-supplied archive through node-tar's async file API, including npm-style package installation and CI artifact …（节选）（Advisory 原文节选） |
| 触发条件 | Validated on the published npm package `tar@7.5.22` (and source main @ 2a22bfc). Vulnerable runtime: Node v20.20.2 (`node -e "console.log(typeof require('zlib').ZstdDecompress)"` prints `undefined`). Non-vulnerable control: Node v24.19.0.  ```js // npm i tar@7.5.22 ; node poc.cjs   (run on Node 20) …（节选）（Advisory 原文节选） |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 17. Alert #122 · GHSA-xm6h-2993-3ch9 / CVE-2026-140230

**node-tar PathReservations.getDirs() quadratic memory amplification via unbounded symlink linkpath depth — uncatchable OOM process kill**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #122；GHSA-xm6h-2993-3ch9；CVE-2026-140230；advisory：https://github.com/advisories/GHSA-xm6h-2993-3ch9 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `<8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | Remote unauthenticated denial of service against any Node.js service accepting .tar or .tar.gz uploads. A 181-byte crafted file kills the entire process with no possibility of graceful recovery — try/catch, Promise rejection handlers, and uncaughtException all fail to intercept the V8 heap exhaustio …（节选）（Advisory 原文节选） |
| 触发条件 | ROOT CAUSE  node-tar enforces a maxDepth=1024 segment cap on entry.path via its CHECKPATH routine. This guard is entirely absent for entry.linkpath — the target path of a symlink entry. PathReservations.reserve() unconditionally pushes entry.linkpath into its path list without any depth validation. …（节选）（Advisory 原文节选） |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 18. Alert #120 · GHSA-wpwg-r92p-fjjh / CVE-2026-140234

**node-tar: Incomplete NUL-byte truncation in ustar, GNU, and PAX names causes name differentials and async crashes**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #120；GHSA-wpwg-r92p-fjjh；CVE-2026-140234；advisory：https://github.com/advisories/GHSA-wpwg-r92p-fjjh |
| 影响范围 | 包 `tar` (npm)，受影响版本 `<8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | In async extraction, a name that still contains a NUL reaches `fs` and throws, which crashes a process that doesn't catch it (the outcome GHSA-gvwx-54wh-qm9j addressed). With `strip`, the surviving characters make node-tar's view of the name differ from other tools'.（Advisory 原文节选） |
| 触发条件 | | # | Location | Default options | |---|---|---| | VULN-006 | `src/header.ts:358` (ustar names); `src/parse.ts:390` (GNU `L`), `:397` (GNU `K`, same regex, not tested separately) | Yes (crash in async `x`); `strip` for the differential | | VULN-021 | `src/pax.ts:179` (the GHSA-gvwx fix site): CR, U+ …（节选）（Advisory 原文节选） |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 19. Alert #121 · GHSA-9hmx-4f52-v64x / CVE-2026-140231

**node-tar: Decompression within the ratio limit is buffered in memory without backpressure, and zero-size entries queue without bound**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #121；GHSA-9hmx-4f52-v64x；CVE-2026-140231；advisory：https://github.com/advisories/GHSA-9hmx-4f52-v64x |
| 影响范围 | 包 `tar` (npm)，受影响版本 `<8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | A service that extracts or lists untrusted compressed archives can be made to use much more memory than the archive size suggests, without hitting the ratio limit.（Advisory 原文节选） |
| 触发条件 | | # | Location | Default options | |---|---|---| | VULN-008 | `src/parse.ts:576-577, 551-555, 343` → `src/read-entry.ts:131` | Yes (`x({file})`, `t({file})`) | | VULN-011 | `src/parse.ts:268-273` (same root cause) | Yes |（Advisory 原文节选） |
| 修复建议 | 修复版本 `>=8.0.0`；Advisory 补丁说明：Queue compressed input and inflate in small slices only while consumers aren't paused, and stop accepting zero-size entries while the queue is non-empty. One patch covering both was validated on a copy of the source (`fixes/VULN-008.diff`).  **Versions:** tested on 7.5.22 (main @ 2a22bfc). 7.5.23 ch …（节选）（节选） |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 20. Alert #103 · GHSA-98v3-7xjr-fg83 / CVE-2026-140251

**node-tar async extraction deadlocks permanently when an entry's linkpath is a hierarchical relative of its own path**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #103；GHSA-98v3-7xjr-fg83；CVE-2026-140251；advisory：https://github.com/advisories/GHSA-98v3-7xjr-fg83 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>=7.5.22 <8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | Availability-only denial of service (no confidentiality or integrity effect, no extraction outside the target directory). Any pipeline that uses node-tar's default asynchronous extraction on POSIX and awaits completion can be wedged forever by a small crafted archive: npm and CI package installation …（节选）（Advisory 原文节选） |
| 触发条件 | Validated on `president-xd/node-tar` main @ 2a22bfc (version 7.5.22) and against the published npm package `tar@7.5.22`, on Linux, Node v24.19.0.  ```js // npm i tar@7.5.22 ; node poc.cjs const { Header, x } = require('tar') const fs = require('fs') const dir = '/tmp/resv-hang'; fs.rmSync(dir, {recu …（节选）（Advisory 原文节选） |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 21. Alert #102 · GHSA-25mm-r35j-6hgm / CVE-2026-140252

**node-tar UnpackSync never completes sync-stream extraction after any failing entry (PEND/UNPEND imbalance)**

| 字段 | 内容 |
|---|---|
| 风险等级 | high（GitHub 报告提供） |
| 名称/编号 | Alert #102；GHSA-25mm-r35j-6hgm；CVE-2026-140252；advisory：https://github.com/advisories/GHSA-25mm-r35j-6hgm |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>=7.5.22 <8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | Availability denial of service (permanent stream hang after a warning). No confidentiality or integrity effect and no incorrect data is written. The affected surface is narrow: only consumers that pipe into `new UnpackSync()` or the stream returned by `x({ sync: true })` (without `file`) and await ` …（节选）（Advisory 原文节选） |
| 触发条件 | Validated on source main @ 2a22bfc and against the published npm package `tar@7.5.22`, Node v24.19.0.  ```js // npm i tar@7.5.22 ; node poc.cjs const { Header, x } = require('tar'); const fs = require('fs') const dir = '/tmp/sync-hang'; fs.rmSync(dir,{recursive:true,force:true}); fs.mkdirSync(dir,{r …（节选）（Advisory 原文节选） |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 22. Alert #111 · GHSA-p96f-8xj2-g85p / CVE-2026-140237

**node-tar: ReadEntry pending PAX size reapplication permits metadata-body file smuggling**

| 字段 | 内容 |
|---|---|
| 风险等级 | moderate（GitHub 报告提供） |
| 名称/编号 | Alert #111；GHSA-p96f-8xj2-g85p；CVE-2026-140237；advisory：https://github.com/advisories/GHSA-p96f-8xj2-g85p |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>=7.0.0 <8.0.0`；本项目安装版本 `7.5.22`；依赖路径：`@tensorflow/tfjs-node>tar` |
| 潜在危害 | Applications that inspect attacker-controlled tar archives with a parser that correctly consumes the second PAX metadata body, then extract them with node-tar, can be affected. A member absent from the inspected member set is treated by node-tar as a real entry and can create or truncate a file insi …（节选）（Advisory 原文节选） |
| 触发条件 | Create `package.json`:  ```json {   "private": true,   "type": "module",   "dependencies": {     "tar": "7.5.22"   } } ```  Create `poc.mjs`:  ```js import fs from 'node:fs' import os from 'node:os' import path from 'node:path' import { Header, extract, list } from 'tar'  const header = data => { …（节选）（Advisory 原文节选） |
| 修复建议 | 修复版本 `>=8.0.0` |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 无该 GHSA；Docker 构建 tfjs-node 本地编译通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |
