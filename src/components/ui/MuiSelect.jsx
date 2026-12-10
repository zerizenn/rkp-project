import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'

function MuiSelect({ label, children, ...props }) {
  return (
    <FormControl fullWidth size="small">
      <InputLabel>{label}</InputLabel>
      <Select label={label} {...props}>
        {children}
      </Select>
    </FormControl>
  )
}

export default MuiSelect