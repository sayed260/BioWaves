import Box from '@mui/material/Box';

interface PageWrapperProps {
  children: React.ReactNode;
  disablePadding?: boolean;
}

export default function PageWrapper({ children, disablePadding = false }: PageWrapperProps) {
  return (
    <Box
      sx={{
        flex: 1,
        width: '100%',
        minWidth: 0,
        overflow: 'hidden',
        p: disablePadding ? 0 : { xs: 2, md: 3 },
      }}
    >
      {children}
    </Box>
  );
}
