export function profilepage() {
    document.querySelector('#app').innerHTML = `
    <h1 class="text-3xl font-bold">โปรไฟล์</h1>
    <p class="mt-2">ชื่อ: [ชื่อนักศึกษา]</p>
    <p>สาขา: เทคโนโลยีสารสนเทศ</p>
    <a href="/" class="mt-6 inline-block underline">
      ← กลับหน้าแรก
    </a>
`
}