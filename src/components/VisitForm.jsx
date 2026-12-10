import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { showDoctors } from '../store/actions/doctorsActions'
import { useSelector } from 'react-redux'
import Spinner from './Spinner'

const emptyForm = {
  petName: '',
  species: '',
  age: '',
  ownerName: '',
  ownerPhone: '',
  doctorName: '',
  visitDate: '',
}

function VisitForm({ onAddVisit }) {
     const [form, setForm] = useState(emptyForm)
     const submitTimeout = useRef(null)
     const [isSubmitting, setIsSubmitting] = useState(false)
     const dispatch = useDispatch()

     const doctors = useSelector((state) => state.doctors.doctors)
     const doctorsLoading = useSelector((state) => state.doctors.loading)
     const doctorsLoaded = useSelector((state) => state.doctors.loaded)

  useEffect(() => {
    if (!doctorsLoaded) {
      dispatch(showDoctors())
    }
  }, [dispatch, doctorsLoaded])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) return

    if (!form.petName || !form.species || !form.age || !form.ownerName || !form.ownerPhone || !form.doctorName) {
      alert('Заполните все поля формы')
      return
    }

    if (!form.visitDate) {
      alert('Выберите дату приёма')
      return
    }

    setIsSubmitting(true)
    submitTimeout.current = window.setTimeout(() => {
      onAddVisit(form)
        .then(() => setForm(emptyForm))
        .catch((error) => {
          const message =
            error?.message ?? 'Не удалось добавить приём. Попробуйте ещё раз.'
          alert(message)
        })
        .finally(() => setIsSubmitting(false))
    }, 500)
  }

  return (
    <form className="visit-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <span className="form-legend">Питомец</span>
        <label>
          Имя
          <input type="text" name="petName" value={form.petName} onChange={handleChange} disabled={isSubmitting} />
        </label>
        <label>
          Вид
          <input type="text" name="species" value={form.species} onChange={handleChange} disabled={isSubmitting} />
        </label>
        <label>
          Возраст
          <input type="number" min="0" name="age" value={form.age} onChange={handleChange} disabled={isSubmitting} />
        </label>
      </div>
 
      <div className="form-group">
        <span className="form-legend">Владелец</span>
        <label>
          Имя
          <input type="text" name="ownerName" value={form.ownerName} onChange={handleChange} disabled={isSubmitting} />
        </label>
        <label>
          Телефон
          <input type="tel" name="ownerPhone" value={form.ownerPhone} onChange={handleChange} disabled={isSubmitting} />
        </label>
      </div>
 
      <div className="form-group">
        <span className="form-legend">Дата приёма</span>
        <label>
          Дата
          <input type="date" name="visitDate" value={form.visitDate} onChange={handleChange} disabled={isSubmitting}/>
        </label>
      </div>

      <div className="form-group">
        <span className="form-legend">Врач</span>
        <label>
          Имя
          <select name="doctorName" value={form.doctorName} onChange={handleChange} disabled={isSubmitting || !doctorsLoaded}>
            <option value="">
              {doctorsLoading ? 'Загрузка врачей...' : 'Выберите врача'}
            </option>
            {doctors.map((doctor) => (
              <option key={doctor} value={doctor}>
                {doctor}
              </option>
            ))}
          </select>
        </label>
      </div>
 
      <button type="submit" className="add-btn" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Spinner label="Добавляем приём" />
            Добавляем...
          </>
        ) : (
          'Добавить приём'
        )}
      </button>
    </form>
  )
}
 
export default VisitForm