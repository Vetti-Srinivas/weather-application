import { useState } from 'react'
import { Button, Paper, TextField } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

/**
 * SearchBox: controlled city search form.
 * Input state stays local. The valid city name goes up through onSearch.
 */
export default function SearchBox({ onSearch, loading = false }) {
  const [city, setCity] = useState('')
  const [touched, setTouched] = useState(false)

  const trimmed = city.trim()
  const onlySpaces = city.length > 0 && trimmed.length === 0
  const tooShort = trimmed.length > 0 && trimmed.length < 2
  const empty = touched && trimmed.length === 0

  let errorText = ''
  if (onlySpaces) errorText = 'City name cannot be only spaces.'
  else if (tooShort) errorText = 'Enter at least 2 characters.'
  else if (empty) errorText = 'Enter a city name.'

  const handleChange = (event) => {
    setCity(event.target.value)
    setTouched(true)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setTouched(true)
    if (trimmed.length < 2) return
    onSearch(trimmed)
  }

  return (
    <Paper
      component="form"
      noValidate
      onSubmit={handleSubmit}
      elevation={0}
      sx={{
        p: 1.5,
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
        gap: 1.5,
        borderRadius: 3,
        bgcolor: 'rgba(255, 255, 255, 0.88)',
        backdropFilter: 'blur(8px)',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)',
      }}
    >
      <TextField
        label="City name"
        placeholder="e.g. London, Tokyo, Mumbai"
        value={city}
        onChange={handleChange}
        error={errorText !== ''}
        helperText={errorText || 'Search any city in the world.'}
        size="small"
        disabled={loading}
        sx={{ flex: '1 1 220px', minWidth: 0 }}
      />
      <Button
        type="submit"
        variant="contained"
        startIcon={<SearchIcon />}
        disabled={loading}
        sx={{
          height: 40,
          px: 3,
          whiteSpace: 'nowrap',
          textTransform: 'none',
          fontWeight: 600,
          boxShadow: '0 6px 16px rgba(37, 99, 235, 0.28)',
        }}
      >
        {loading ? 'Searching...' : 'Search'}
      </Button>
    </Paper>
  )
}
