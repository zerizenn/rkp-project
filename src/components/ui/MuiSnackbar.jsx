import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'

function MuiSnackbar({ open, onClose, message, severity = 'success' }) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={onClose}
    >
      <Alert onClose={onClose} severity={severity} variant="filled">
        {message}
      </Alert>
    </Snackbar>
  )
}

export default MuiSnackbar