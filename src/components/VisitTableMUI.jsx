import { useMemo, useState } from 'react'
import MuiTable from './ui/MuiTable'
import MuiButton from './ui/MuiButton'
import MuiTextField from './ui/MuiTextField'
import MuiSnackbar from './ui/MuiSnackbar'

import {
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableSortLabel,
  Checkbox,
  FormGroup,
  FormControlLabel,
  TablePagination,
  Paper,
  Box,
} from '@mui/material'

const columns = [
  { id: 'id', label: '№' },
  { id: 'petName', label: 'Питомец' },
  { id: 'species', label: 'Вид' },
  { id: 'age', label: 'Возраст' },
  { id: 'ownerName', label: 'Владелец' },
  { id: 'ownerPhone', label: 'Телефон' },
  { id: 'doctorName', label: 'Врач' },
  { id: 'visitDate', label: 'Дата приёма' },
]

function VisitTableMUI({ visits, onDeleteVisit, onDeleteVisits }) {
  const [search, setSearch] = useState('')
  const [orderBy, setOrderBy] = useState('petName')
  const [order, setOrder] = useState('asc')
  const [selected, setSelected] = useState([])
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(5)
  const [visibleColumns, setVisibleColumns] = useState(
    columns.map((column) => column.id)
  )
  const [message, setMessage] = useState('')

  const filteredVisits = useMemo(() => {
    const filtered = visits.filter((visit) =>
      columns.some((column) =>
        String(visit[column.id] ?? '')
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    )

    return [...filtered].sort((a, b) => {
      let first = a[orderBy] ?? ''
      let second = b[orderBy] ?? ''

      if (orderBy === 'age' || orderBy === 'id') {
        first = Number(first)
        second = Number(second)
      } else {
        first = String(first).toLowerCase()
        second = String(second).toLowerCase()
      }

      if (first < second) return order === 'asc' ? -1 : 1
      if (first > second) return order === 'asc' ? 1 : -1
      return 0
    })
  }, [visits, search, orderBy, order])

  const pageVisits = filteredVisits.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  )

  function handleSort(column) {
    if (orderBy === column) {
      setOrder(order === 'asc' ? 'desc' : 'asc')
    } else {
      setOrderBy(column)
      setOrder('asc')
    }
  }

  function handleSelect(id) {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    )
  }

  function handleSelectAll() {
    const pageIds = pageVisits.map((visit) => visit.id)
    const allSelected = pageIds.every((id) => selected.includes(id))

    if (allSelected) {
      setSelected((prev) => prev.filter((id) => !pageIds.includes(id)))
    } else {
      setSelected((prev) => [...new Set([...prev, ...pageIds])])
    }
  }

  function handleDeleteSelected() {
    if (selected.length === 0) return

    onDeleteVisits(selected)
    setSelected([])
    setMessage('Выбранные записи удалены')
  }

  function handleDeleteOne(id) {
    onDeleteVisit(id)
    setSelected((prev) => prev.filter((item) => item !== id))
    setMessage('Запись удалена')
  }

  function handleColumnChange(id) {
    setVisibleColumns((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    )
  }

  return (
    <Paper sx={{ p: 2, borderRadius: 2 }}>
      <MuiTextField
        label="Поиск по таблице"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value)
          setPage(0)
        }}
        sx={{ mb: 2 }}
      />

      <h3>Отображаемые столбцы</h3>

      <FormGroup row>
        {columns.map((column) => (
          <FormControlLabel
            key={column.id}
            label={column.label}
            control={
              <Checkbox
                checked={visibleColumns.includes(column.id)}
                onChange={() => handleColumnChange(column.id)}
              />
            }
          />
        ))}
      </FormGroup>

      <Box sx={{ mb: 2 }}>
        <MuiButton
          color="error"
          disabled={selected.length === 0}
          onClick={handleDeleteSelected}
        >
          Удалить выбранные ({selected.length})
        </MuiButton>
      </Box>

      <MuiTable>
        <TableHead>
          <TableRow>
            <TableCell padding="checkbox">
              <Checkbox
                checked={
                  pageVisits.length > 0 &&
                  pageVisits.every((visit) => selected.includes(visit.id))
                }
                onChange={handleSelectAll}
              />
            </TableCell>

            {columns
              .filter((column) => visibleColumns.includes(column.id))
              .map((column) => (
                <TableCell key={column.id}>
                  <TableSortLabel
                    active={orderBy === column.id}
                    direction={orderBy === column.id ? order : 'asc'}
                    onClick={() => handleSort(column.id)}
                  >
                    {column.label}
                  </TableSortLabel>
                </TableCell>
              ))}

            <TableCell>Действие</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {pageVisits.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={visibleColumns.length + 2}
                align="center"
              >
                Записи не найдены
              </TableCell>
            </TableRow>
          ) : (
            pageVisits.map((visit, index) => (
              <TableRow key={visit.id}>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selected.includes(visit.id)}
                    onChange={() => handleSelect(visit.id)}
                  />
                </TableCell>

                {columns
                  .filter((column) =>
                    visibleColumns.includes(column.id)
                  )
                  .map((column) => (
                    <TableCell key={column.id}>
                      {column.id === 'id'
                        ? page * rowsPerPage + index + 1
                        : visit[column.id]}
                    </TableCell>
                  ))}

                <TableCell>
                  <MuiButton
                    color="error"
                    size="small"
                    onClick={() => handleDeleteOne(visit.id)}
                  >
                    Удалить
                  </MuiButton>
                </TableCell>
              </TableRow>
            ))
          )}

          <TableRow>
            <TableCell colSpan={visibleColumns.length + 2}>
              <strong>Всего записей: {filteredVisits.length}</strong>
            </TableCell>
          </TableRow>
        </TableBody>
      </MuiTable>

      <TablePagination
        component="div"
        count={filteredVisits.length}
        page={page}
        onPageChange={(event, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(event) => {
          setRowsPerPage(parseInt(event.target.value, 10))
          setPage(0)
        }}
        rowsPerPageOptions={[5, 10, 25]}
        labelRowsPerPage="Записей на странице:"
      />

      <MuiSnackbar
        open={Boolean(message)}
        message={message}
        onClose={() => setMessage('')}
      />
    </Paper>
  )
}

export default VisitTableMUI