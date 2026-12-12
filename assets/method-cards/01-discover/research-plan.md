# Research plan

**Stage:** Discover · **Lưu vào:** working file trong `01-discover/` · **Thời gian ước tính:** nửa ngày để lập, cập nhật khi có kết quả

**Là gì**
Một bảng cho cả giai đoạn Discover, mỗi research question một dòng: đã có gì, trả lời bằng method nào, và kết quả nào làm đổi quyết định.

**Vì sao nên làm**
Team thấy câu nào đã trả lời được, câu nào cần người thật, và câu nào không đáng làm.

**Khi nào dùng**
- Sau khi có scope, assumption và research question
- Khi một brief có nhiều câu hỏi và thời gian không đủ cho tất cả

**Khi nào bỏ qua**
- Chỉ có một câu hỏi, một method, và team đã đồng ý cách làm

**Cách làm**
1. Chép từng research question vào một dòng, kèm assumption và quyết định nó phục vụ.
2. Kiểm context library trước. Phần đã trả lời được ghi kèm ID nguồn.
3. Chọn method theo điều cần biết:

| Cần biết | Xem trước ở | Không trả lời được |
|---|---|---|
| Team đã biết gì chưa | Context library: research cũ, ticket, review | Điều chưa ai ghi lại |
| Ngành và đối thủ làm gì | Desk research, competitor analysis | User của sản phẩm này |
| User đang làm gì, ở mức nào | Analytics, log, ticket | Vì sao |
| Vì sao, trong bối cảnh nào | Interview, observation | Bao nhiêu người |
| Bao nhiêu người gặp hoặc nghĩ vậy | Survey, khi đã biết cần hỏi gì | Điều chưa biết để hỏi |
| Giới hạn và ai quyết | Stakeholder | Hành vi của user |

4. Ghi `Changes the decision if`. Kết quả nào cũng dẫn tới cùng một quyết định thì bỏ dòng.
5. Xếp thứ tự: dòng rẻ và rủi ro cao làm trước. Thống nhất với stakeholder.

**Bảng**

`Research question | Assumption | Decision | Already have | Method | Who or data | Changes the decision if | Effort and date | Status`

`Status`: `planned`, `running`, `answered`, `dropped`.

**AI giúp được ở đâu**
- Đối chiếu từng câu hỏi với context library, kèm ID và quote
- Đề xuất hai method khác loại cho một câu hỏi, và nói mỗi method không trả lời được gì
- Phản biện plan nháp: dòng thừa, method lệch câu hỏi, thứ tự

**Phần bạn vẫn tự làm**
- Chọn method, cắt dòng, ước lượng công sức
- Mở từng ID để kiểm
- Thống nhất plan với stakeholder

**Lưu ý**
Nhờ "viết research plan" bằng một câu thường cho ra bản theo khuôn, và dòng nào cũng thành phỏng vấn. Đưa từng research question vào. Không có analytics hay không gặp được business thì ghi method thay thế và nhãn `assumed`.

**Kết quả**
Bảng research plan đã thống nhất, mỗi dòng có người làm và ngày dự kiến.
