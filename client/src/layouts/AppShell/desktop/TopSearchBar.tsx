import { Box } from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import SearchBox from 'features/old/user/SearchBox'

// Reuses the old SearchBox, which stores the text and starts the (debounced) search itself.
// Typing here only moves the user to /search, where the results are shown.
// Replaced by the new search in Phase 8.
export const TopSearchBar = () => {
  const navigate = useNavigate()
  const openSearchPage = () => navigate('/search')

  return (
    // The input's change event bubbles up to this wrapper.
    <Box px={4} position="sticky" top={0} zIndex="sticky" bg="bg.canvas" onChange={openSearchPage}>
      <SearchBox />
    </Box>
  )
}
