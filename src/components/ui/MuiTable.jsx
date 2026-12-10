import TableContainer from '@mui/material/TableContainer'
import Table from '@mui/material/Table'
import Paper from '@mui/material/Paper'

function MuiTable({ children, ...props }) {
  return (
    <TableContainer component={Paper}>
      <Table {...props}>
        {children}
      </Table>
    </TableContainer>
  )
}

export default MuiTable