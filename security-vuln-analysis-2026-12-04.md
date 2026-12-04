# nsfw-api Dependabot 漏洞报告 · 结构化清单（10 条）

## 数据来源与口径

| 项 | 说明 |
|---|---|
| 报告 | GitHub → penndu/nsfw-api → Security → Dependabot alerts（Open 10 / Closed 91），2026-12-04 读取 |
| 等级/评分/受影响版本/修复版本/依赖链 | 直接取自 GitHub 报告告警详情页 |
| 潜在危害/触发条件/修复建议细节 | 取自对应 GitHub Advisory 原文（`overview`），标注「节选」；报告详情页本身不展开这些正文 |
| 验证方式 | **报告未提供**。10 条均无验证步骤字段，统一标注缺失，不推断 |
| 排序 | CVSS v4 分数降序；同分按告警编号升序。9 High + 1 Moderate |
## 关键结论

- 10 条**全部是 `tar`（npm）的间接依赖漏洞**，manifest 均为 `yarn.lock`，关系均为 Transitive。
- 依赖链：`@tensorflow/tfjs-node@4.22.0 → tar@^6.1.11`（经 `@mapbox/node-pre-gyp@1.0.9`）及 `tar@^6.2.1`；实际安装 **tar 7.5.22**。
- 报告显示 **「Dependabot cannot update tar to a non-vulnerable version」**：因上游约束锁在 `^6.x`，自动修复失败；**最早可修复版本 8.0.2**（跨大版本，需人工处理）。
- 10 条告警集中在 8 小时～2 天前开，属于新披露批次；此前 `yarn audit` 曾报 0，说明 Advisory 库近期更新。

## 风险总览（高 → 低）

| 序 | Alert | 等级 | CVSS v4 | 漏洞标题 | 受影响版本 |
|---:|---:|---|---|---|---|
| 1 | #108 | High | 7.2 | node-tar: Symlink linkpath containment bypass via entry paths ending in '/.' | `>= 7.5.5, < 8.0.0` |
| 2 | #107 | High | 7.2 | node-tar: Symlink containment bypass via chained symlinks lets tar.x() create links that resolve outside the extraction directory (regression since 7.5.5) | `>= 7.5.5, < 8.0.0` |
| 3 | #106 | High | 7.2 | node-tar: Symlink target escapes the extraction directory through an in-archive symlink chain | `>= 7.5.5, < 8.0.0` |
| 4 | #109 | High | 7.2 | node-tar parses PAX extended headers by newline-splitting instead of length-delimiting, causing record dropping and forged-field injection | `>= 7.5.5, < 8.0.0` |
| 5 | #104 | High | 7.2 | node-tar: Nested symlink target can escape node-tar extraction root | `>= 7.5.22, < 8.0.0` |
| 6 | #110 | High | 7.1 | node-tar: Non-finite PAX size (Infinity) bypasses validation, causing extraction entry loss and an uncaught exception when re-packing | `>= 7.5.22, < 8.0.0` |
| 7 | #105 | High | 7.1 | node-tar crashes the process with an uncaught exception on a 4-byte zstd magic header when the Node runtime lacks native zstd | `>= 7.5.22, < 8.0.0` |
| 8 | #103 | High | 7.1 | node-tar async extraction deadlocks permanently when an entry's linkpath is a hierarchical relative of its own path | `>= 7.5.22, < 8.0.0` |
| 9 | #102 | High | 7.1 | node-tar UnpackSync never completes sync-stream extraction after any failing entry (PEND/UNPEND imbalance) | `>= 7.5.22, < 8.0.0` |
| 10 | #111 | Moderate | 6.9 | node-tar: ReadEntry pending PAX size reapplication permits metadata-body file smuggling  | `>= 7.0.0, < 8.0.0` |
---


### 1. Alert #108 · GHSA-jmj2-9c5q-vw73 / CVE-2026-140245

**node-tar: Symlink linkpath containment bypass via entry paths ending in '/.'**

| 字段 | 内容 |
|---|---|
| 风险等级 | High · CVSS v4 7.2/10 `AV:N/AC:L/AT:N/PR:N/UI:P/VC:L/VI:H/VA:L/SC:N/SI:N/SA:N`（报告提供） |
| 名称/编号 | Alert #108；GHSA-jmj2-9c5q-vw73；CVE-2026-140245；advisory：https://github.com/advisories/GHSA-jmj2-9c5q-vw73 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>= 7.5.5, < 8.0.0`；manifest `yarn.lock`；关系 Transitive；实际安装 7.5.22。依赖链：`@tensorflow/tfjs-node@4.22.0 → tar@^6.1.11`（经 `@mapbox/node-pre-gyp@1.0.9`）、`tar@^6.2.1` |
| 潜在危害 | A crafted archive can create a symlink pointing outside the extraction directory using default options and without any warning. `node-tar`'s own subsequent entries cannot follow the link — `mkdir` refuses symlink parents and file writes use `O_NOFOLLOW` — so the outside write is **consumer-mediated**: a caller that later writes through the extracted path writes outside the destination. This is the same impact model as the accepted GHSA-9ppj-qmqm-q256 / CVE-2026-31802, and it is not claimed to be an in-library writ …（节选）（GitHub Advisory 原文节选） |
| 触发条件 | **报告未提供独立触发条件** |
| 修复建议 | 报告：最早可修复版本 `8.0.2`；自动修复失败（上游约束 `^6.x`）。需人工升级并验证兼容性。 Advisory 补丁说明：```ts const base = path.posix.dirname(normalize(entry.path)) ```  Using the same base the filesystem will use makes the check and the write agree. Verified against a 1,464-pair property corpus: 300 buggy pairs rejected, 0 legitimate pairs rejected, 0 new accepts; 677 existing tests pass.（节选） |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 应无该 GHSA；Docker 构建时 tfjs-node 本地编译需重新通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 2. Alert #107 · GHSA-3wwj-8j6r-q339 / CVE-2026-140250

**node-tar: Symlink containment bypass via chained symlinks lets tar.x() create links that resolve outside the extraction directory (regression since 7.5.5)**

| 字段 | 内容 |
|---|---|
| 风险等级 | High · CVSS v4 7.2/10 `AV:N/AC:L/AT:N/PR:N/UI:P/VC:L/VI:H/VA:L/SC:N/SI:N/SA:N`（报告提供） |
| 名称/编号 | Alert #107；GHSA-3wwj-8j6r-q339；CVE-2026-140250；advisory：https://github.com/advisories/GHSA-3wwj-8j6r-q339 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>= 7.5.5, < 8.0.0`；manifest `yarn.lock`；关系 Transitive；实际安装 7.5.22。依赖链：`@tensorflow/tfjs-node@4.22.0 → tar@^6.1.11`（经 `@mapbox/node-pre-gyp@1.0.9`）、`tar@^6.2.1` |
| 潜在危害 | **Vulnerability type:** link following and path traversal in archive extraction (CWE-59, CWE-22). With default options, `tar.x()` creates a symlink inside the extraction directory that resolves outside it, up to `/`. This breaks the README's documented guarantee for `SymbolicLink` entries. **Who is impacted:** applications that extract attacker-controlled tarballs with `tar` 7.5.5–7.5.22 using default options and then access paths under the extraction directory. Examples: serving extracted files (as in the `expres …（节选）（GitHub Advisory 原文节选） |
| 触发条件 | **报告未提供独立触发条件** |
| 修复建议 | 报告：最早可修复版本 `8.0.2`；自动修复失败（上游约束 `^6.x`）。需人工升级并验证兼容性。 |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 应无该 GHSA；Docker 构建时 tfjs-node 本地编译需重新通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 3. Alert #106 · GHSA-4pf9-5fpx-xmr6 / CVE-2026-140249

**node-tar: Symlink target escapes the extraction directory through an in-archive symlink chain**

| 字段 | 内容 |
|---|---|
| 风险等级 | High · CVSS v4 7.2/10 `AV:N/AC:L/AT:N/PR:N/UI:P/VC:L/VI:H/VA:L/SC:N/SI:N/SA:N`（报告提供） |
| 名称/编号 | Alert #106；GHSA-4pf9-5fpx-xmr6；CVE-2026-140249；advisory：https://github.com/advisories/GHSA-4pf9-5fpx-xmr6 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>= 7.5.5, < 8.0.0`；manifest `yarn.lock`；关系 Transitive；实际安装 7.5.22。依赖链：`@tensorflow/tfjs-node@4.22.0 → tar@^6.1.11`（经 `@mapbox/node-pre-gyp@1.0.9`）、`tar@^6.2.1` |
| 潜在危害 | An attacker who supplies a tarball can make tar.x() with default options leave symlinks inside the extraction directory that point to any path on the system. tar itself does not write through them, but any later read or write of the extracted files by the application follows them: the PoC overwrites a file outside the extraction directory and resolves a link to /etc/hostname. This gives arbitrary file read and write as the extracting user, the same impact as GHSA-83g3-92jg-28cx and GHSA-9ppj-qmqm-q256. Application …（节选）（GitHub Advisory 原文节选） |
| 触发条件 | x/        Directory x/y   ->  ..                    (resolves to cwd: allowed) l     ->  x/y/../secret.txt     (checked as cwd/x/secret.txt; really cwd/../secret.txt)   - [STRIPABSOLUTEPATH] validates the lexically normalized linkpath, x/secret.txt, which is inside cwd.  - [SYMLINK] runs ENSURE_NO_SYMLINK on path.resolve(...) of the linkpath, which also removes y/.. before checking, so it never sees that x/y is a symlink.  - [LINK] then creates the link with the raw linkpath, x/y/../secret.txt. The kernel resolves …（节选）（GitHub Advisory 原文节选） |
| 修复建议 | 报告：最早可修复版本 `8.0.2`；自动修复失败（上游约束 `^6.x`）。需人工升级并验证兼容性。 |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 应无该 GHSA；Docker 构建时 tfjs-node 本地编译需重新通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 4. Alert #109 · GHSA-rgjp-p5j7-w36x / CVE-2026-140235

**node-tar parses PAX extended headers by newline-splitting instead of length-delimiting, causing record dropping and forged-field injection**

| 字段 | 内容 |
|---|---|
| 风险等级 | High · CVSS v4 7.2/10 `AV:N/AC:L/AT:N/PR:N/UI:P/VC:L/VI:H/VA:L/SC:N/SI:N/SA:N`（报告提供） |
| 名称/编号 | Alert #109；GHSA-rgjp-p5j7-w36x；CVE-2026-140235；advisory：https://github.com/advisories/GHSA-rgjp-p5j7-w36x |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>= 7.5.5, < 8.0.0`；manifest `yarn.lock`；关系 Transitive；实际安装 7.5.22。依赖链：`@tensorflow/tfjs-node@4.22.0 → tar@^6.1.11`（经 `@mapbox/node-pre-gyp@1.0.9`）、`tar@^6.2.1` |
| 潜在危害 | Integrity via cross-implementation divergence. A single attacker-controlled filename in a directory that a victim archives with any length-compliant packer (GNU tar, bsdtar, Python tarfile), later extracted or listed by a node-tar consumer, or simply a hand-crafted archive, makes node-tar assign an arbitrary `path`, `size`, `linkpath`, `mode`, `uid`/`gid`, or `mtime` to an entry that every compliant reader sees differently. This defeats name-based and attribute-based inspection and provides an injection route into …（节选）（GitHub Advisory 原文节选） |
| 触发条件 | Validated on source main @ 2a22bfc and against the published npm package `tar@7.5.22`, Node v24.19.0, compared with GNU tar 1.35 and Python 3.13. ```bash # create files whose names embed a newline + a forged record tail, pack with a compliant packer python3 - <<'EOF' import os; d='/tmp/paxnl/src'; os.makedirs(d, exist_ok=True) open(os.path.join(d,'A'*95+'\nTAIL1.txt'),'w').write('PAX-DEPENDENT\n')          # legit newline name open(os.path.join(d,'B'*95+'\n'+'24 path=forged-name.txt'),'w').write('INJECTED\n')  # f …（节选）（GitHub Advisory 原文节选） |
| 修复建议 | 报告：最早可修复版本 `8.0.2`；自动修复失败（上游约束 `^6.x`）。需人工升级并验证兼容性。 |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 应无该 GHSA；Docker 构建时 tfjs-node 本地编译需重新通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 5. Alert #104 · GHSA-6wwr-g865-f46r / CVE-2026-140248

**node-tar: Nested symlink target can escape node-tar extraction root**

| 字段 | 内容 |
|---|---|
| 风险等级 | High · CVSS v4 7.2/10 `AV:N/AC:L/AT:N/PR:N/UI:P/VC:L/VI:H/VA:L/SC:N/SI:N/SA:N`（报告提供） |
| 名称/编号 | Alert #104；GHSA-6wwr-g865-f46r；CVE-2026-140248；advisory：https://github.com/advisories/GHSA-6wwr-g865-f46r |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>= 7.5.22, < 8.0.0`；manifest `yarn.lock`；关系 Transitive；实际安装 7.5.22。依赖链：`@tensorflow/tfjs-node@4.22.0 → tar@^6.1.11`（经 `@mapbox/node-pre-gyp@1.0.9`）、`tar@^6.2.1` |
| 潜在危害 | **报告未提供危害描述** |
| 触发条件 | **报告未提供独立触发条件** |
| 修复建议 | 报告：最早可修复版本 `8.0.2`；自动修复失败（上游约束 `^6.x`）。需人工升级并验证兼容性。 |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 应无该 GHSA；Docker 构建时 tfjs-node 本地编译需重新通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 6. Alert #110 · GHSA-ph3c-p786-j4rp / CVE-2026-140242

**node-tar: Non-finite PAX size (Infinity) bypasses validation, causing extraction entry loss and an uncaught exception when re-packing**

| 字段 | 内容 |
|---|---|
| 风险等级 | High · CVSS v4 7.1/10 `AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:L/VA:H/SC:N/SI:N/SA:N`（报告提供） |
| 名称/编号 | Alert #110；GHSA-ph3c-p786-j4rp；CVE-2026-140242；advisory：https://github.com/advisories/GHSA-ph3c-p786-j4rp |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>= 7.5.22, < 8.0.0`；manifest `yarn.lock`；关系 Transitive；实际安装 7.5.22。依赖链：`@tensorflow/tfjs-node@4.22.0 → tar@^6.1.11`（经 `@mapbox/node-pre-gyp@1.0.9`）、`tar@^6.2.1` |
| 潜在危害 | **报告未提供危害描述** |
| 触发条件 | **报告未提供独立触发条件** |
| 修复建议 | 报告：最早可修复版本 `8.0.2`；自动修复失败（上游约束 `^6.x`）。需人工升级并验证兼容性。 |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 应无该 GHSA；Docker 构建时 tfjs-node 本地编译需重新通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 7. Alert #105 · GHSA-72fp-85cc-g945 / CVE-2026-140241

**node-tar crashes the process with an uncaught exception on a 4-byte zstd magic header when the Node runtime lacks native zstd**

| 字段 | 内容 |
|---|---|
| 风险等级 | High · CVSS v4 7.1/10 `AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:L/VA:H/SC:N/SI:N/SA:N`（报告提供） |
| 名称/编号 | Alert #105；GHSA-72fp-85cc-g945；CVE-2026-140241；advisory：https://github.com/advisories/GHSA-72fp-85cc-g945 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>= 7.5.22, < 8.0.0`；manifest `yarn.lock`；关系 Transitive；实际安装 7.5.22。依赖链：`@tensorflow/tfjs-node@4.22.0 → tar@^6.1.11`（经 `@mapbox/node-pre-gyp@1.0.9`）、`tar@^6.2.1` |
| 潜在危害 | Availability-only denial of service via process crash. Four attacker-controlled bytes, with no tar structure, kill any pipeline on an affected Node runtime that lists or extracts an attacker-supplied archive through node-tar's async file API, including npm-style package installation and CI artifact processing. The impact is conditional on the Node version: it is present on Node 18.x, 20.x, 21.x, 22.0-22.14, and 23.0-23.7 (Node 20 is an Active LTS line in wide production use) and inert on Node 22.15+ / 23.8+ / 24+. …（节选）（GitHub Advisory 原文节选） |
| 触发条件 | Validated on the published npm package `tar@7.5.22` (and source main @ 2a22bfc). Vulnerable runtime: Node v20.20.2 (`node -e "console.log(typeof require('zlib').ZstdDecompress)"` prints `undefined`). Non-vulnerable control: Node v24.19.0. ```js // npm i tar@7.5.22 ; node poc.cjs   (run on Node 20) const { x } = require('tar'); const fs = require('fs') fs.writeFileSync('/tmp/z4.tar', Buffer.from([0x28,0xb5,0x2f,0xfd,0x01,0x02,0x03,0x04])) fs.rmSync('/tmp/z-out',{recursive:true,force:true}); fs.mkdirSync('/tmp/z-out …（节选）（GitHub Advisory 原文节选） |
| 修复建议 | 报告：最早可修复版本 `8.0.2`；自动修复失败（上游约束 `^6.x`）。需人工升级并验证兼容性。 |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 应无该 GHSA；Docker 构建时 tfjs-node 本地编译需重新通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 8. Alert #103 · GHSA-98v3-7xjr-fg83 / CVE-2026-140251

**node-tar async extraction deadlocks permanently when an entry's linkpath is a hierarchical relative of its own path**

| 字段 | 内容 |
|---|---|
| 风险等级 | High · CVSS v4 7.1/10 `AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:L/VA:H/SC:N/SI:N/SA:N`（报告提供） |
| 名称/编号 | Alert #103；GHSA-98v3-7xjr-fg83；CVE-2026-140251；advisory：https://github.com/advisories/GHSA-98v3-7xjr-fg83 |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>= 7.5.22, < 8.0.0`；manifest `yarn.lock`；关系 Transitive；实际安装 7.5.22。依赖链：`@tensorflow/tfjs-node@4.22.0 → tar@^6.1.11`（经 `@mapbox/node-pre-gyp@1.0.9`）、`tar@^6.2.1` |
| 潜在危害 | Availability-only denial of service (no confidentiality or integrity effect, no extraction outside the target directory). Any pipeline that uses node-tar's default asynchronous extraction on POSIX and awaits completion can be wedged forever by a small crafted archive: npm and CI package installation, artifact processing, bundlers, and any service that extracts third-party tarballs. Impact is a permanent silent hang, with all subsequent entries in the archive never extracted. Unauthenticated, remote, no user interac …（节选）（GitHub Advisory 原文节选） |
| 触发条件 | Validated on `president-xd/node-tar` main @ 2a22bfc (version 7.5.22) and against the published npm package `tar@7.5.22`, on Linux, Node v24.19.0. ```js // npm i tar@7.5.22 ; node poc.cjs const { Header, x } = require('tar') const fs = require('fs') const dir = '/tmp/resv-hang'; fs.rmSync(dir, {recursive:true, force:true}); fs.mkdirSync(dir, {recursive:true}) const b = Buffer.alloc(512) new Header({ path: 'a/b', type: 'Link', linkpath: 'a', size: 0, mode: 0o644 }).encode(b, 0) // linkpath 'a' is ancestor of 'a/b' f …（节选）（GitHub Advisory 原文节选） |
| 修复建议 | 报告：最早可修复版本 `8.0.2`；自动修复失败（上游约束 `^6.x`）。需人工升级并验证兼容性。 |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 应无该 GHSA；Docker 构建时 tfjs-node 本地编译需重新通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 9. Alert #102 · GHSA-25mm-r35j-6hgm / CVE-2026-140252

**node-tar UnpackSync never completes sync-stream extraction after any failing entry (PEND/UNPEND imbalance)**

| 字段 | 内容 |
|---|---|
| 风险等级 | High · CVSS v4 7.1/10 `AV:N/AC:L/AT:N/PR:N/UI:P/VC:N/VI:L/VA:H/SC:N/SI:N/SA:N`（报告提供） |
| 名称/编号 | Alert #102；GHSA-25mm-r35j-6hgm；CVE-2026-140252；advisory：https://github.com/advisories/GHSA-25mm-r35j-6hgm |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>= 7.5.22, < 8.0.0`；manifest `yarn.lock`；关系 Transitive；实际安装 7.5.22。依赖链：`@tensorflow/tfjs-node@4.22.0 → tar@^6.1.11`（经 `@mapbox/node-pre-gyp@1.0.9`）、`tar@^6.2.1` |
| 潜在危害 | Availability denial of service (permanent stream hang after a warning). No confidentiality or integrity effect and no incorrect data is written. The affected surface is narrow: only consumers that pipe into `new UnpackSync()` or the stream returned by `x({ sync: true })` (without `file`) and await `end` / `finish` / `close`. The default asynchronous API and the common file-based synchronous API (`x({ sync: true, file })`, which returns void) are unaffected. A single 512-byte crafted or damaged entry is enough to we …（节选）（GitHub Advisory 原文节选） |
| 触发条件 | Validated on source main @ 2a22bfc and against the published npm package `tar@7.5.22`, Node v24.19.0. ```js // npm i tar@7.5.22 ; node poc.cjs const { Header, x } = require('tar'); const fs = require('fs') const dir = '/tmp/sync-hang'; fs.rmSync(dir,{recursive:true,force:true}); fs.mkdirSync(dir,{recursive:true}) const b = Buffer.alloc(512) new Header({ path:'ln', type:'Link', linkpath:'nonexistent', size:0, mode:0o644 }).encode(b,0) const u = x({ sync: true, cwd: dir })          // the UnpackSync stream let ended …（节选）（GitHub Advisory 原文节选） |
| 修复建议 | 报告：最早可修复版本 `8.0.2`；自动修复失败（上游约束 `^6.x`）。需人工升级并验证兼容性。 |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 应无该 GHSA；Docker 构建时 tfjs-node 本地编译需重新通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |

### 10. Alert #111 · GHSA-p96f-8xj2-g85p / CVE-2026-140237

**node-tar: ReadEntry pending PAX size reapplication permits metadata-body file smuggling **

| 字段 | 内容 |
|---|---|
| 风险等级 | Moderate · CVSS v4 6.9/10 `AV:L/AC:L/AT:N/PR:N/UI:N/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N`（报告提供） |
| 名称/编号 | Alert #111；GHSA-p96f-8xj2-g85p；CVE-2026-140237；advisory：https://github.com/advisories/GHSA-p96f-8xj2-g85p |
| 影响范围 | 包 `tar` (npm)，受影响版本 `>= 7.0.0, < 8.0.0`；manifest `yarn.lock`；关系 Transitive；实际安装 7.5.22。依赖链：`@tensorflow/tfjs-node@4.22.0 → tar@^6.1.11`（经 `@mapbox/node-pre-gyp@1.0.9`）、`tar@^6.2.1` |
| 潜在危害 | Applications that inspect attacker-controlled tar archives with a parser that correctly consumes the second PAX metadata body, then extract them with node-tar, can be affected. A member absent from the inspected member set is treated by node-tar as a real entry and can create or truncate a file inside the configured extraction directory. This can bypass archive member allowlists, malware scanning, or policy checks when the inspection and extraction layers use different tar implementations. The demonstrated archive …（节选）（GitHub Advisory 原文节选） |
| 触发条件 | Create `package.json`: ```json {   "private": true,   "type": "module",   "dependencies": {     "tar": "7.5.22"   } } ```  Create `poc.mjs`:  ```js import fs from 'node:fs' import os from 'node:os' import path from 'node:path' import { Header, extract, list } from 'tar'  const header = data => {   const block = Buffer.alloc(512)   new Header(data).encode(block)   return block }  const paxRecord = (key, value) => {   const payload = ` ${key}=${value}\n`   let length = Buffer.byteLength(payload) + 1   while (Buffer. …（节选）（GitHub Advisory 原文节选） |
| 修复建议 | 报告：最早可修复版本 `8.0.2`；自动修复失败（上游约束 `^6.x`）。需人工升级并验证兼容性。 |
| 验证方式 | **报告未提供**。建议自行补充：升级后 `yarn audit` 应无该 GHSA；Docker 构建时 tfjs-node 本地编译需重新通过；`/classify`、`/classify-many` 冒烟测试。以上为建议，**非报告内容** |