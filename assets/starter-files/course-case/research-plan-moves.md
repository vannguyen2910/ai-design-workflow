# Ba cách dùng AI để lập research plan: Delivery App (fictional)

Dùng trong Lesson 2, mục "Research plan". Dữ liệu đầu vào:

- `brief-notes-plain.txt`: brief của business (B01 đến B10).
- `source-notes-plain.txt`: chỉ lấy các dòng R và F, coi như evidence đang có trong context library.
- `raw/I01.txt`, `raw/I02.txt`: hai transcript phỏng vấn đã ẩn danh.

Ba research question: Q1 "Khách làm gì khi cần dời khung giờ giao?", Q2 "Giá nằm ở đâu trong lý do khách không đặt đơn thứ hai?", Q3 "Khách đặt lại vào lúc nào sau đơn đầu?".

Kết quả dưới đây chạy một lần bằng một AI agent (2026-12-10), rút gọn và giữ nguyên ý.

## 1. Đã có gì rồi

**Prompt**

> Đọc context library. Với từng research question dưới đây, liệt kê điều đã trả lời được, kèm ID nguồn và quote nguyên văn. Phần chưa có nguồn thì ghi "chưa có nguồn". Không bổ sung bằng kiến thức chung.

**Kết quả đã lưu**

- Q1: khách chỉ biết giờ giao bị khoá khi thử đổi (I02 turn 04), và có người hỏi trên diễn đàn cách đổi (F02). Tỷ lệ của từng cách: chưa có nguồn.
- Q2: có người chê giá cao (F07; I02 turn 14), có người thấy hơi đắt nhưng vẫn đặt (R06; I01 turn 16), có người phiền vì chờ hơn vì giá (I02 turn 10). Lý do khách không đặt đơn thứ hai: chưa có nguồn.
- Q3: chưa có nguồn.

## 2. Chọn method cho từng câu hỏi

**Prompt**

> Với research question này, đề xuất hai method khác loại. Với mỗi method: nó trả lời phần nào, không trả lời được phần nào, cần ai hoặc dữ liệu gì, và công sức tương đối. Ít nhất một method không phải phỏng vấn. Đừng đề xuất chạy cả hai.

**Kết quả đã lưu**

| Câu | Method | Trả lời được | Không trả lời được | Công sức |
|---|---|---|---|---|
| Q1 | Ticket support và event huỷ đơn | Khách liên hệ hoặc huỷ khi nào | Ý định của người không làm gì | Thấp đến vừa |
| Q1 | Usability test với tình huống cần dời giờ | Khách tìm ở đâu, kẹt ở đâu | Tần suất ngoài thực tế | Vừa |
| Q2 | Interview khách đã dừng sau đơn đầu | Giá đứng cạnh lý do nào | Tỷ trọng trên toàn bộ khách | Cao |
| Q2 | So tỷ lệ đặt đơn hai theo phí đơn đầu | Phí cao có đi cùng ít đặt lại không | Nguyên nhân | Thấp đến vừa |
| Q3 | Analytics khoảng cách giữa đơn một và đơn hai | Phân bố thời điểm đặt lại | Vì sao | Thấp |
| Q3 | Diary study với khách mới | Hoàn cảnh khiến khách đặt lại | Phân bố đại diện | Cao |

## 3. Phản biện plan

**Prompt**

> Đây là research plan nháp. Với từng dòng, nêu quyết định nào đổi theo kết quả. Chỉ ra dòng mà kết quả nào cũng dẫn tới cùng một quyết định, method không khớp câu hỏi, và thứ tự nên đổi. Không tự thêm số liệu hay nguồn.

**Kết quả đã lưu**

- Q1: app có thể không ghi lại "đổi giờ", và huỷ đơn chưa chắc là muốn đổi giờ.
- Q2: nếu giá là lý do chính thì cả hai hướng đầu tư đều không khớp, trong khi quý này không đổi giá (B06).
- Q3: analytics trả lời được thời điểm, nhưng không cho biết gửi nhắc có làm khách đặt lại nhiều hơn không. Muốn biết phải thử có nhóm đối chứng.
- Thứ tự: bắt đầu tuyển người cho Q2 trước vì lâu, trong lúc đó chạy analytics Q3.

## Chỗ cần tự kiểm

- R06 trùng nguyên văn I01 turn 16, và F07 trùng I02 turn 14. Đừng đếm thành hai nguồn độc lập.
- I01 turn 06 nói về huỷ đơn, chưa chắc là muốn dời giờ.
- Giá là lý do chính (B02) và mốc ngày thứ 7 (B04) là giả định trong brief, chưa có nguồn.
- Công sức và thứ tự là phán đoán của AI. Chưa ai kiểm tra log hay ticket có tồn tại không.
