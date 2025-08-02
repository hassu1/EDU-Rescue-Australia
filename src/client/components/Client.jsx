import {Box} from '@mui/material'
import images from '../../image'
const Client = () => {
  return (
    <>
        <Box sx={{
            boxShadow:'0 0 20px #3333',
            padding: '30px 0'
        }}>
                <Box sx={{ 
                    backgroundImage: `url(${images.ClientImg})`,
                    backgroundPosition: '50%',
                    height:'65px',
                    animation:'animatedBackground 40s linear infinite'
                }} />
 

        </Box>
    </>
  )
}

export default Client

