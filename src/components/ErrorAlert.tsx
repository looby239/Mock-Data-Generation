export default function ErrorAlert({ message }: { message: string }) { return <div className="error" role="alert"><strong>Đã xảy ra lỗi</strong><span>{message}</span></div>; }
