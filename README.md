# 校园游戏社区作品目录

开发者在自己的仓库发布校园或游戏模式。这里收录作品的试玩链接、源码、署名和反馈入口。普通玩家想修复建筑、补充照片或反馈玩法，可以到对应作品的 Issues，或在校园漫游中使用「修改」。

## 提交自己的作品

1. 从 [地图模板](https://github.com/CampusGames/map-template) 或 [玩法模板](https://github.com/CampusGames/mode-template) 开始，也可以在原作者许可范围内改编现有作品。修复原作请向原仓库发 PR。独立改编请换一个作品 ID，保留来源和许可。
2. 在自己的 GitHub 仓库维护代码，发布到独立 HTTPS 站点。填写实际试玩过的地图、玩法和各自版本。完整流程见[创作者指南](https://github.com/CampusGames/campus-games/blob/main/docs/creators.md)。
3. Fork 本仓库，新增一份小于等于 8 KiB 的登记文件。地图用 `entries/maps/<账号>/<作品ID>.json`，玩法用 `entries/modes/<账号>/<作品ID>.json`。新版本更新同一文件。
4. 使用 Node.js 22.13 或更高版本，在本仓库运行 `npm test` 和 `npm run build`，然后提交 PR。无需上传模型、打包网页或脚本，也无需修改平台仓库。不会写 JSON 时，可使用「申请收录作品」Issue 模板。

下面是 `entries/maps/alice/ginkgo.json` 的示例。请替换全部示例信息，尤其是 `git rev-parse HEAD` 输出的 40 位提交号。`creditsPath` 从源码仓库根目录算起。玩法的 `kind` 填 `mode`。

```json
{
  "kind": "map",
  "owner": "alice",
  "id": "ginkgo",
  "title": "银杏书院",
  "version": "1.0.0",
  "revision": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "repository": "https://github.com/alice/map-ginkgo",
  "playUrl": "https://alice.github.io/map-ginkgo/",
  "creditsPath": "src/maps/ginkgo/CREDITS.md"
}
```

## 谁来判断能否一起玩

地图作者维护地标、边界与可通行区域。玩法作者定义地图要求，测试具有代表性的校园。平台用同一套规则检查所有组合。官方维护者在引入具体版本前运行浏览器测试，并复核实际游玩体验。请在 PR 区分“能启动”和“已完整试玩”。遇到具体组合的问题请附两个作品的版本和复现步骤。

## 维护者检查

- 核对登记文件路径、账号、固定提交、素材署名与实际的外部试玩地址。作者可更新站点，源码链接固定到登记的版本。审核登记不要求在平台上执行第三方代码。
- 普通收录仅更改对应的 JSON。合并后工作流从 `entries/` 生成 `dist/catalog.json`，设置好 Pages 后由主站按需读取。站点只展示作品信息并链接到作者的独立域名。
- `official.lock.json` 由发布维护者单独审核，不会写入 `catalog.json`。它指定官方游戏的地图与模式版本和源码摘要。更新后，主站仍需手动选定清单的完整提交号才能发布。参见[官方发布流程](https://github.com/CampusGames/campus-games/blob/main/docs/content-release.md)。
- 确认外部链接失效或有问题，可更新或移除对应登记。作品仓库仍由原作者维护。

本仓库的目录工具采用 [MIT 许可](LICENSE)。每件作品的代码、数据和素材以其自身的说明为准。
