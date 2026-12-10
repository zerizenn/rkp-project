import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import VisitForm from '../components/VisitForm'
import VisitTableMUI from '../components/VisitTableMUI'
import { showVisits, createVisit, deleteVisit, deleteVisits } from '../store/actions/visitsActions'

function Visits() {
  const visits = useSelector(state => state.visits.visits)
  const loading = useSelector(state => state.visits.loading)
  const error = useSelector(state => state.visits.error)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(showVisits())
  }, [dispatch])

  function handleAddVisit(formData) {
    return dispatch(createVisit(formData)).unwrap()
  }

  function handleDeleteVisit(id) {
    dispatch(deleteVisit(id))
  }

  function handleDeleteVisits(ids) {
    dispatch(deleteVisits(ids))
  }

  if (loading) return <p>Загрузка...</p>
  if (error) return <p>Ошибка: {error}</p>

  return (
    <section id="clinic" className="clinic-page">
      <h1>Ветеринарная клиника</h1>
      <VisitForm onAddVisit={handleAddVisit} />
      <h2>Приёмы</h2>
      <VisitTableMUI visits={visits} onDeleteVisit={handleDeleteVisit} onDeleteVisits={handleDeleteVisits}/>
    </section>
  )
}

export default Visits