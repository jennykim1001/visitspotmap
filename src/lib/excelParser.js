import * as XLSX from 'xlsx'

const REQUIRED_COLUMNS = ['이름', '주소']

// FR1: 엑셀 파일(.xlsx)을 파싱해 카페 목록으로 변환한다.
// 필수 컬럼(이름/주소)이 없으면 목록 대신 에러 메시지를 반환한다.
export function parseExcelFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = (event) => {
      try {
        const workbook = XLSX.read(event.target.result, { type: 'array' })
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]]
        const rows = XLSX.utils.sheet_to_json(firstSheet, { defval: '' })

        if (rows.length === 0) {
          resolve({ cafes: [], error: '엑셀에 데이터가 없습니다.' })
          return
        }

        const columns = Object.keys(rows[0])
        const missingColumns = REQUIRED_COLUMNS.filter((col) => !columns.includes(col))

        if (missingColumns.length > 0) {
          resolve({
            cafes: [],
            error: `필수 컬럼(${missingColumns.join(', ')})이 없습니다. 첫 줄이 "이름", "주소", "카테고리"인지 확인해주세요.`,
          })
          return
        }

        const cafes = rows.map((row) => ({
          cafe_name: String(row['이름'] ?? '').trim(),
          cafe_address: String(row['주소'] ?? '').trim(),
          category: String(row['카테고리'] ?? '').trim(),
        }))

        resolve({ cafes, error: null })
      } catch (error) {
        resolve({ cafes: [], error: '엑셀 파일을 읽는 중 오류가 발생했습니다.' })
      }
    }

    reader.onerror = () => reject(reader.error)
    reader.readAsArrayBuffer(file)
  })
}
