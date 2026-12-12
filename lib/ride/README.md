# 手绘过山车

原入口展示「云岭断崖」并保留一笔绘制，原版海岛路线仍可在地图广场打开。广场、每日修轨、排行榜和票夹共用一份游戏代码。站主提供 10 条起始路线，统计由真实操作产生。

## 本地运行

在仓库根目录执行以下命令。使用仓库的 Bun 版本即可，不需要 Cloudflare 账号。

```sh
bun install --frozen-lockfile
bun run ride:dev
```

打开 http://127.0.0.1:18786/posts/draw-your-ride/play/ ，加上 `?view=discover` 可直达广场。用独立浏览器配置或普通窗口和无痕窗口模拟两名玩家。只在本机回环地址监听。服务默认读取 `~/.local/share/draw-your-ride/community.sqlite`，可通过 `RIDE_DATA_DIR` 和 `RIDE_PORT` 指定其他存档目录和端口。

- 游戏通过 HttpOnly Cookie 识别浏览器。清除 Cookie 会失去匿名作品的管理权。匿名身份无法保证一人一号。
- 本地地址只能在同机访问。点「分享 → 下载可玩网页」可把副本交给另一台设备。朋友可在浏览器中运行，不会同步收藏或分数。求修链接和地图码也包含完整副本，不能远程撤销。
- 试乘、求修和离线导入不上传草稿。只有点击发布才会将地图写入共享库，默认仅链接。公开改画生成独立 ID 和直接来源。作品收回后，已发出的地图副本不受影响。
- 浏览器本地保存画稿和最近 30 张车票。排行榜仅接受通过验证的乘坐记录。服务端复算轨道、抓拍时机和修轨目标，无法证明按键一定来自真人。

## 开发及检查

```sh
bun run ride:bundle
bun test
bun run build
git diff --check
```

`lib/ride/app.js` 是客户端入口，`engine.js` 供浏览器和服务端共用。`scripts/build-ride.mjs` 重建原有公开路径下的 `game.js`，需随源码一起提交。Eleventy 仍然原样复制作品目录。独立本地版用 `scripts/ride-dev.mjs` 运行相同的 API，SQLite 适配器也用于回归测试。

## 线上环境边界

生产入口是 `functions/api/ride/[[route]].js`。需要为 Pages 项目独立绑定 `RIDE_DB` 并在对应 D1 数据库应用 `migrations/ride/0001_community.sql`。预览和生产应各用自己的库。未绑定时 API 返回 503，基础路线和本机草稿可以继续使用。不要上传本地 SQLite 文件、存档或测试数据。

举报写入 reports 表，站主可按 track 查询并复核，必要时把对应用户作品的 visibility 设为 hidden。公开测试前应确认审核负责人和处置流程。数据表只保存在本地或所绑定的数据库中，仓库不含实际用户记录。

## 乘坐场景

新路线 ID 为 summit，单独记录抓拍成绩。路线从提升链的最后一段开始，在崖边短暂停住后释放，经过俯冲、棚洞、带倾角的弯道、变半径回环、起伏段和制动站。按 120 Hz 模拟，原有手绘图与海岛图保留旧规则。二维轮廓只作示意，新路线不提供二维改画。游戏速度、载荷和轨道为娱乐模拟。

默认发车手势会启动浏览器合成的风声、轮轨、链条和刹车声，静音选择保存在本机。自由乘坐时约 2.4 秒后淡出界面，鼠标移动、按键聚焦或轻点可唤回。保留退出入口和减少动态时的全景视角。无 WebGL 2 时仅显示二维兼容画面。

构建会将 lib/ride/assets 中的纹理随游戏打包，无外部网络请求。已有本地数据库会在下次本地启动时通过 INSERT OR IGNORE 补入新路线。已有远端数据库需在发布前单独补入新路线。

### 前排画面

云岭断崖的航拍底图 © swisstopo。山景与表面材质的来源见 [素材说明](assets/README.md)。场景中的水面、栈道、树冠、棚洞、站台均由程序构建，录屏应标明为三维模拟。每次修改轨道后需重新检查支撑净空和灯光位置。

参考 [Epic 的接触阴影](https://dev.epicgames.com/documentation/unreal-engine/contact-shadows-in-unreal-engine) 和 [后期处理说明](https://dev.epicgames.com/documentation/unreal-engine/post-process-effects-in-unreal-engine)，渲染器结合太阳投影、局部深度遮蔽和前后帧重投影。参考 [曝光适应](https://dev.epicgames.com/documentation/unreal-engine/auto-exposure-in-unreal-engine?lang=en-US)，进出棚洞依里程渐变曝光。这里没有使用实时测光。水面用镜像相机，树影只在贴图加载后烘焙一次。游戏运行时无需访问这些网站。
