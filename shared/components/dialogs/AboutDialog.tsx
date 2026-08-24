'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { APP_VERSION } from '@/shared/constants/app';

interface AboutDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function AboutDialog({ open, onClose }: AboutDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: 2,
            p: 1,
            position: 'relative',
            top: { xs: 0, sm: '-10%' },
          },
        },
      }}
    >
      <DialogTitle sx={{ pb: 1, fontWeight: 600, fontSize: '1.15rem' }}>
        About
      </DialogTitle>

      <DialogContent sx={{ pt: '8px !important' }}>
        <Stack spacing={2} sx={{ my: 1 }}>
          <Typography variant="body1" sx={{ fontWeight: 600, color: 'text.primary' }}>
            Version ({APP_VERSION})
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
            BioWave Application was developed by{' '}
            <Link
              href="https://www.aranasecurity.com/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                fontWeight: 600,
                color: 'primary.main',
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
            >
              Arana Security
            </Link>
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>
            Copyright ©{' '}
            <Link
              href="https://www.aranasecurity.com/"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                fontWeight: 500,
                color: 'primary.main',
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              Arana Security
            </Link>{' '}
            2026
          </Typography>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2, pt: 1 }}>
        <Button
          onClick={onClose}
          variant="contained"
          sx={{
            textTransform: 'none',
            px: 2.5,
            bgcolor: 'primary.main',
            '&:hover': { bgcolor: 'primary.dark' },
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
