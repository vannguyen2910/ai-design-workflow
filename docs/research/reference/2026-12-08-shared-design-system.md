# Design system có sẵn và design system dùng chung nhiều repo

Ngày tra cứu: 2026-12-08.

## Trả lời ngắn

1. **Team chưa có design system:** đừng viết component từ đầu. Chọn một bộ mã nguồn mở, đổi token (màu, chữ, khoảng cách, bo góc) thành của mình, chỉ thêm component khi sản phẩm cần.
2. **Một team, một repo:** để design system ngay trong repo như hiện tại là đủ.
3. **Nhiều team, nhiều repo:** tách design system thành một repo riêng, phát hành theo phiên bản. Repo của từng team cài một phiên bản cụ thể, không chép tay. Cần sửa thì gửi pull request về repo design system.

**Sơ đồ: bạn đang ở tình huống nào**

```mermaid
flowchart TD
  A{"Team đã có design system?"}
  A -- Chưa --> B["Chọn một bộ mã nguồn mở<br/>rồi đổi token"]
  A -- Rồi --> C{"Có mấy repo dùng nó?"}
  B --> C
  C -- Một --> D["Để ngay trong repo của dự án"]
  C -- Nhiều --> E["Tách thành repo riêng,<br/>phát hành theo phiên bản"]
```

## 1. Bắt đầu từ bộ có sẵn

| Bộ | License | Cách dùng | Hợp khi | Lưu ý |
|---|---|---|---|---|
| [shadcn/ui](https://ui.shadcn.com) | MIT | Chép code component vào repo của bạn | Muốn sửa sâu, muốn giao diện riêng | Code là của bạn nên bạn tự bảo trì |
| [Mantine](https://github.com/mantinedev/mantine) | MIT | Cài package, đổi theme | Cần nhiều component chạy ngay | Sửa sâu khó hơn |
| [Material UI](https://github.com/mui/material-ui) | MIT | Cài package, đổi theme | Team quen Material Design | Bộ MUI X nâng cao có gói trả phí (nguồn thứ cấp) |
| [Ant Design](https://github.com/ant-design/ant-design) | MIT | Cài package, đổi theme | Sản phẩm quản trị, nhiều bảng và form | Giao diện có cá tính riêng rõ |
| [Radix Themes](https://github.com/radix-ui/themes) | MIT | Cài package | Cần mặc định gọn, dùng được ngay | Ít component hơn các bộ trên |
| [Carbon](https://github.com/carbon-design-system/carbon) | Apache 2.0 | Cài package | Sản phẩm doanh nghiệp, cần tài liệu kỹ | Mang ngôn ngữ thiết kế của IBM |
| [Primer](https://primer.style) | MIT | Cài package | Công cụ cho developer; hoặc để học cách viết tài liệu | Trang chủ ghi Primer làm cho sản phẩm GitHub. License code không bao gồm logo và thương hiệu `[to confirm]` |

**Sơ đồ: chọn bộ khởi đầu**

```mermaid
flowchart TD
  A{"Cần sửa sâu vào code component?"}
  A -- Có --> B["shadcn/ui"]
  A -- Không --> C{"Sản phẩm thuộc loại nào?"}
  C -- "Nhiều bảng và form" --> D["Ant Design"]
  C -- "Quen Material Design" --> E["Material UI"]
  C -- "Cần bộ phổ thông, chạy ngay" --> F["Mantine hoặc Radix Themes"]
  C -- "Doanh nghiệp, tài liệu kỹ" --> G["Carbon"]
```

Nên làm theo thứ tự: chọn một bộ, đổi token, giữ lại những component mà journey đang cần, viết rule "chỉ dùng component đã có". Đừng trộn hai bộ.

**Sơ đồ: từ bộ có sẵn đến design system của team**

```mermaid
flowchart TD
  A["Bộ mã nguồn mở"] --> B["Đổi token<br/>màu, chữ, khoảng cách, bo góc"]
  B --> C["Giữ component<br/>mà journey cần"]
  C --> D["Viết rule:<br/>chỉ dùng cái đã có"]
  D --> E["Prototype"]
  E -- "Thiếu component" --> C
```

Token có định dạng chung: Design Tokens Community Group phát hành bản ổn định [2025.10](https://www.designtokens.org/tr/2025.10/) (10/2025), có hỗ trợ nhiều theme và nhiều brand. Đây là Community Group của W3C, không phải chuẩn W3C chính thức. Style Dictionary, Tokens Studio và Terrazzo đã hỗ trợ.

## 2. Nhiều team dùng chung một design system

### Repo design system chứa gì

```
design-system/
  tokens/        token, nguồn duy nhất
  components/    code component
  docs/          mỗi component một trang
  AGENTS.md      rule dùng design system, đi cùng package
  skills/        skill dùng chung (thêm màn hình, kiểm tra)
  CHANGELOG.md
```

**Sơ đồ: system map**

```mermaid
flowchart TB
  subgraph DS["Repo design-system (một nguồn)"]
    T[tokens] --> C[components]
    C --> D[docs]
    R["AGENTS.md và skills"]
  end
  DS -- "phát hành v1.2.0" --> REG[("Nơi chứa package")]
  REG --> A["Repo Team A<br/>ghim v1.2.0"]
  REG --> B["Repo Team B<br/>ghim v1.2.0"]
  REG --> E["Repo Team C<br/>ghim v1.1.0"]
  A -. "pull request" .-> DS
  B -. "pull request" .-> DS
  E -. "pull request" .-> DS
```

### Ba cách để repo của team lấy design system

| Cách | Team nhận được gì | Cập nhật | Hợp khi | Cái giá |
|---|---|---|---|---|
| Package có phiên bản (npm) | Bản đóng gói, không sửa trực tiếp | Nâng số phiên bản | Nhiều team cần giống nhau | Phải có người phát hành |
| Registry kiểu [shadcn](https://ui.shadcn.com/docs/registry) | Code được chép vào repo | Chạy `add` lại; chưa thấy cơ chế tự cập nhật `[to confirm]` | Mỗi team cần chỉnh riêng | Dễ lệch nhau |
| Git submodule | Cả repo, ghim ở một commit | Đổi commit ghim | Không muốn dựng registry | Nhiều người thấy khó dùng |

**Sơ đồ: ba cách khác nhau ở đâu**

```mermaid
flowchart LR
  S["Repo design-system"]
  S -- "build và đóng gói" --> P["Package<br/>team cài, không sửa"]
  S -- "chép file" --> G["Registry<br/>code nằm trong repo team, sửa được"]
  S -- "ghim một commit" --> M["Submodule<br/>cả repo nằm trong repo team"]
```

Mặc định nên chọn **package**. Registry hợp khi bạn muốn cho team quyền sửa code.

### Phát hành và cập nhật

- Đánh số theo SemVer: sửa lỗi tăng patch, thêm tính năng tăng minor, đổi gây vỡ tăng major. [Changesets](https://github.com/changesets/changesets) giúp ghi thay đổi và nâng số.
- Package private trên [GitHub Packages](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry): repo team thêm dòng `@org:registry=https://npm.pkg.github.com` vào `.npmrc`. Trên máy cá nhân cần personal access token (classic) có quyền `read:packages`. Trong GitHub Actions, `GITHUB_TOKEN` dùng được nếu repo đã được cấp quyền đọc package. Không commit token.
- Registry private: khai báo trong `components.json`, token để trong biến môi trường ([tài liệu](https://ui.shadcn.com/docs/registry/authentication)).
- Bot như Renovate có thể mở pull request nâng phiên bản trong từng repo; bản major để người duyệt ([nguồn thứ cấp](https://artofstyleframe.com/blog/design-system-versioning-changelogs/)).

**Sơ đồ: một bản cập nhật đi đến team thế nào**

```mermaid
flowchart TD
  A["Sửa trong repo<br/>design system"] --> B["Ghi thay đổi<br/>và đánh số SemVer"]
  B --> C["Phát hành"]
  C --> D["Bot mở pull request<br/>ở repo team"]
  D --> E{"Bản major?"}
  E -- Có --> F["Người trong team duyệt,<br/>sửa chỗ vỡ"]
  E -- Không --> G["Kiểm tra tự động qua<br/>thì merge"]
```

### Rule và skill đi cùng thế nào

- Rule về design system nằm trong repo design system và đi kèm package. `AGENTS.md` của repo team chỉ ghi vài dòng: đọc file rule trong package trước khi dựng.
- Rule riêng của sản phẩm (scope, dữ liệu, journey) ở lại repo team.
- Skill dùng chung để một chỗ. [Agent Skills](https://agentskills.io) là định dạng mở. Một số công cụ cho phép dùng một git repo private làm nơi phát hành skill.

**Sơ đồ: rule nào nằm ở đâu**

```mermaid
flowchart TB
  subgraph DS["Đi cùng package design system"]
    A["Chỉ dùng token và component đã có"]
    B["Skill dùng chung"]
  end
  subgraph TEAM["Repo của từng team"]
    C["AGENTS.md: đọc rule trong package trước"]
    D["Rule riêng: scope, dữ liệu, journey"]
  end
  C --> A
  AI["Công cụ AI"] --> C
  AI --> D
  AI --> B
```

### Ai sửa, sửa ở đâu

1. Team cần component chưa có: dựng tạm trong repo của mình, đánh dấu là tạm.
2. Mở issue ở repo design system: cần gì, màn nào, vì sao component hiện có không đủ.
3. Gửi pull request vào repo design system. Người phụ trách duyệt.
4. Phát hành phiên bản mới, các repo nâng lên và xoá bản tạm.

**Sơ đồ: đưa một component mới vào design system**

```mermaid
sequenceDiagram
  participant T as Team sản phẩm
  participant O as Người phụ trách DS
  participant R as Repo team khác
  T->>T: Dựng tạm trong repo của mình
  T->>O: Mở issue: cần gì, màn nào, vì sao
  T->>O: Gửi pull request
  O-->>T: Duyệt hoặc yêu cầu sửa
  O->>T: Phát hành phiên bản mới
  O->>R: Phát hành phiên bản mới
  T->>T: Nâng phiên bản, xoá bản tạm
```

Phải có người chịu trách nhiệm quyết định cuối. Mô hình mỗi team cùng duyệt dễ phình to khi không ai chốt ([nguồn thứ cấp](https://artofstyleframe.com/blog/design-system-versioning-changelogs/)). Ngưỡng "hai team cùng cần thì mới đưa vào design system" là đề xuất của khoá, không phải chuẩn.

## Chưa kiểm được

- Chưa thử cách nào trên một dự án thật.
- Chưa tìm được nguồn so sánh trực tiếp monorepo với repo riêng. Nếu các team chịu dùng chung một repo, monorepo bỏ được bước phát hành.
- Chakra UI và gói trả phí của MUI X chỉ đọc qua nguồn thứ cấp.
