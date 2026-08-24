'use client';

import LogoutIcon from '@mui/icons-material/Logout';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

interface LogoutConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function LogoutConfirmDialog({
  open,
  onClose,
  onConfirm,
}: LogoutConfirmDialogProps) {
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
      <DialogTitle sx={{ pb: 1, fontWeight: 600, fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: 1 }}>
        <LogoutIcon sx={{ color: 'primary.main', fontSize: 22 }} />
        Logout
      </DialogTitle>

      <DialogContent sx={{ pt: '8px !important' }}>
        <Typography variant="body1" sx={{ color: 'text.secondary', my: 1 }}>
          Are you sure you want to logout?
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2, pt: 1 }}>
        <Button
          onClick={onClose}
          color="inherit"
          sx={{ textTransform: 'none', px: 2 }}
        >
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          sx={{
            textTransform: 'none',
            px: 2.5,
            bgcolor: 'primary.main',
            '&:hover': { bgcolor: 'primary.dark' },
          }}
        >
          Logout
        </Button>
      </DialogActions>
    </Dialog>
  );
}
