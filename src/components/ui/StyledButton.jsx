import { styled } from '@mui/material/styles'
import Button from '@mui/material/Button'

const StyledButton = styled(Button)({
  background: 'linear-gradient(45deg, #1976d2 30%, #9c27b0 90%)',
  borderRadius: 10,
  color: '#fff',
  padding: '10px 24px',
  textTransform: 'none',
  '&:hover': {
    background: 'linear-gradient(45deg, #1565c0 30%, #7b1fa2 90%)',
  },
})

export default StyledButton