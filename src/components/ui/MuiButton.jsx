import Button from '@mui/material/Button'

function MuiButton({ children, ...props }) {
  return (
    <Button variant="contained" {...props}>
      {children}
    </Button>
  )
}

export default MuiButton