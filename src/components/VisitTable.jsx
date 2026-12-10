import VisitRow from './VisitRow'

function VisitTable({ visits, onDeleteVisit }) {
  return (
    <table className="visits-table">
      <thead>
        <tr>
          <th>Id</th>
          <th>Питомец</th>
          <th>Вид</th>
          <th>Возраст</th>
          <th>Владелец</th>
          <th>Телефон</th>
          <th>Врач</th>
          <th>Дата приёма</th>
          <th>Действие</th>
        </tr>
      </thead>
      <tbody>
        {visits.length === 0 ? (
          <tr>
            <td colSpan="9" style={{ textAlign: 'center' }}>
              Пока нет ни одного приёма
            </td>
          </tr>
        ) : (
          visits.map((visit, index) => (
            <VisitRow key={visit.id} visit={visit} rowNumber={index + 1} onDeleteVisit={onDeleteVisit}/>
          ))
        )}
      </tbody>
    </table>
  )
}

export default VisitTable