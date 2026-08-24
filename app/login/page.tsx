import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import BioWaveWhiteLogo from '@/views/auth/components/BioWaveWhiteLogo';
import LoginForm from '@/views/auth/components/LoginForm';
import ParticleCanvas from '@/views/auth/components/ParticleCanvas';

export default function LoginPage() {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        backgroundColor: '#132843',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Dynamic Interactive Particle Constellation Canvas */}
      <ParticleCanvas />

      {/* Main Content Container */}
      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 1,
          px: { xs: 2, sm: 4, md: 6 },
          py: 3,
        }}
      >
        <Grid
          container
          spacing={{ xs: 4, md: 8 }}
          sx={{
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Left Column: BioWave Brand Logo */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: { xs: 'center', md: 'center' },
              pl: { md: 2 },
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                maxWidth: { xs: 240, sm: 290, md: 340 },
              }}
            >
              <BioWaveWhiteLogo width="100%" height="auto" />
            </Box>
          </Grid>

          {/* Right Column: Portal Login Card */}
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: { xs: 'center', md: 'flex-end' },
            }}
          >
            <LoginForm />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
