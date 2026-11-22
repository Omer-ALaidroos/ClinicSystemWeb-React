import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';

export function SpecialityCard({ speciality, Icon = MedicalServicesIcon, onEdit }) {
    const doctorCount = speciality.totalDoctors ?? speciality.doctorsCount ?? 0;

    return <Grid size={{ xs: 12, md: 6, lg: 4 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderRadius: '16px',
                  bgcolor: '#ffffff',
                  border: '1px solid var(--border-subtle, #e4ebe9)',
                  boxShadow: '0 2px 12px rgba(0, 0, 0, 0.03)',
                  transition: 'transform 150ms ease, box-shadow 150ms ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 18px rgba(0, 105, 82, 0.08)',
                  },
                }}
              >
                <Box>
                  {/* Header inside card */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: '12px',
                        bgcolor: 'var(--surface-container-low, #e5f8f3)',
                        color: 'primary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon sx={{ fontSize: 26 }} />
                    </Box>

                    <Chip
                      label={speciality.isActive ? 'نشط بالعيادات' : 'معلّق مؤقتاً'}
                      size="small"
                      sx={{
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        bgcolor: speciality.isActive ? '#ddf5ee' : '#fef3e2',
                        color: speciality.isActive ? '#006952' : '#f5a524',
                      }}
                    />
                  </Box>

                  {/* Title and Description */}
                  <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'text.primary', mb: 1 }}>
                    {speciality.name}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: '0.825rem',
                      color: 'text.secondary',
                      lineHeight: 1.6,
                      mb: 2.5,
                    }}
                  >
                    {speciality.description || 'لا يوجد وصف تفصيلي مسجل.'}
                  </Typography>
                </Box>

                {/* Footer info inside card */}
                <Box
                  sx={{
                    pt: 2,
                    borderTop: '1px solid var(--border-subtle, #e4ebe9)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <MedicalServicesIcon sx={{ fontSize: 18, color: '#3e665c' }} />
                    <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: 'text.primary' }}>
                      {doctorCount} {doctorCount === 1 ? 'طبيب مسجل' : 'أطباء مسجلين'}
                    </Typography>
                  </Box>

                  <Button
                    size="small"
                    variant="text"
                    color="primary"
                    onClick={() => onEdit?.(speciality)}
                    sx={{ fontWeight: 700, fontSize: '0.785rem' }}
                  >
                    تعديل
                  </Button>
                </Box>
              </Paper>
            </Grid>
}
