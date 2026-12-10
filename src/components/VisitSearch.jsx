import { useState } from 'react'
import { useSelector } from 'react-redux'
import MuiTextField from './ui/MuiTextField'
import MuiCard from './ui/MuiCard'
import VisitTableMUI from './VisitTableMUI'
import { useDispatch } from 'react-redux'
import { deleteVisit, deleteVisits} from '../store/actions/visitsActions'
import StyledButton from './ui/StyledButton'

function VisitSearch() {
  const visits = useSelector((state) => state.visits.visits)
  const [search, setSearch] = useState('')
  const [submittedSearch, setSubmittedSearch] = useState('')

  const filteredVisits = visits.filter((visit) =>
    [
      visit.petName,
      visit.ownerName,
      visit.doctorName,
    ].some((value) =>
      value.toLowerCase().includes(submittedSearch.toLowerCase())
    )
  )

  function handleSubmit(event) {
    event.preventDefault()
    setSubmittedSearch(search)
  }

  const dispatch = useDispatch()

    function handleDeleteVisit(id) {
        dispatch(deleteVisit(id))
    }

    function handleDeleteVisits(ids) {
        dispatch(deleteVisits(ids))
    }

  return (
    <MuiCard>
      <h2>Поиск приёмов</h2>

      <form onSubmit={handleSubmit}>
        <MuiTextField
          label="Имя питомца, владельца или врача"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <StyledButton type="submit" variant="contained" color="primary">
          Найти
        </StyledButton>
      </form>

      <h3>Результаты поиска</h3>

      <VisitTableMUI
        visits={filteredVisits}
        onDeleteVisit={handleDeleteVisit}
        onDeleteVisits={handleDeleteVisits}
      />
    </MuiCard>
  )
}

export default VisitSearch