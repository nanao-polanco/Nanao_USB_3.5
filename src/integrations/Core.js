export async function UploadFile({file}){ return { file_url: URL.createObjectURL(file) }; }
export async function SendEmail({to, subject, body}){ console.log('SendEmail stub', to, subject); return true; }
export default { UploadFile, SendEmail };
