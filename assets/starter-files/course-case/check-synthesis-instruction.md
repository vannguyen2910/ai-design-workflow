# Instruction: kiểm quote trong file synthesis bằng chương trình

Dùng trong Practice 3, phần Synthesis. Đưa đoạn dưới cho AI coding tool, kèm đường dẫn tới file synthesis và folder transcript đã ẩn danh.

> Tôi có hai thứ.
>
> - Folder **raw**: mỗi file là một transcript đã ẩn danh, ví dụ `I01.txt`. Mỗi lượt nói nằm trên một dòng và bắt đầu bằng số lượt, ví dụ `04 P1: ...`.
> - File **synthesis.md**: trong đó mỗi quote có dạng `"quote" (I-02)`. Mã `I-02` là mã quote; bảng "Chỉ mục quote" ở cuối file cho biết mỗi mã là file raw nào (tên không có đuôi, ví dụ `I01`) và lượt số mấy.
>
> Viết một script nhỏ và chạy nó.
>
> **Kiểm quote.** Với mỗi quote, mở file raw và lượt được ghi, rồi kiểm tra quote có nằm nguyên văn trong lượt đó hay không. Bỏ qua khác biệt về khoảng trắng, xuống dòng, chữ hoa chữ thường và kiểu dấu ngoặc (thẳng hay cong). Không bỏ qua khác biệt về chữ. Chỉ nhận lượt của participant; lượt của người phỏng vấn báo không đạt.
>
> **Kiểm mã.** Mọi mã quote `I-nn` ở bất kỳ chỗ nào trong file (kể cả trong bảng theme và bảng insight, không chỉ cạnh quote) phải có một dòng trong bảng chỉ mục, và dòng đó phải trỏ tới một file và một lượt có thật. Hai mã không được trỏ cùng một lượt.
>
> In từng quote và từng mã là đạt hay không đạt. Với mỗi chỗ không đạt, ghi lý do ngắn: file raw không tồn tại, lượt không tồn tại, lượt là của người phỏng vấn, quote không nằm trong lượt đó, hoặc quote trống. Không sửa file nào. Việc so khớp do script làm, không nhờ AI đánh giá.

Kết quả đúng: quote nào AI chép sai một chữ phải báo không đạt; quote chép đúng nhưng khác khoảng trắng hay dấu ngoặc vẫn đạt; quote có mã trỏ sai số lượt trong bảng chỉ mục báo không đạt dù chữ đúng; mã không có trong bảng, hoặc trỏ tới lượt không có, báo không đạt.

Phép kiểm tra này chứng minh quote có thật ở đúng lượt. Nó không chứng minh theme hay insight đúng, và không phát hiện lượt nào bị bỏ sót. Phần đó là của bạn (mục "chưa vào theme" và bước validate).
