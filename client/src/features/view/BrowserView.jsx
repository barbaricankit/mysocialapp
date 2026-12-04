import { Box, Grid } from '@chakra-ui/react'
import { BrowserLeftSideBar, BrowserRightSideBar, useTheme } from '.'

const BrowserView = ({ element }) => {
  const { tabView } = useTheme()

  return (
    <Grid h='100%' templateColumns={tabView ? '1fr 7fr' : '1fr 4fr 1.4fr'}>
      <BrowserLeftSideBar />
      <Box borderRight="1px">{element}</Box>
      {!tabView && <BrowserRightSideBar />}
    </Grid>
  )
}

export default BrowserView
