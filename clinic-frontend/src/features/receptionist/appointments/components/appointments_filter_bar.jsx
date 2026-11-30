/**
 * AppointmentsFilterBar Component
 * 4-column filter controls (Specialty, Doctor, Payment status, Search) + status tabs and reset button.
 */

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

export function AppointmentsFilterBar({
  specialties = [],
  doctors = [],
  selectedSpecialty = "all",
  selectedDoctor = "all",
  selectedPayment = "all",
  statusTab = "all",
  searchQuery = "",
  totalResults = 0,
  counts = { all: 0, scheduled: 0, completed: 0 },
  onSpecialtyChange,
  onDoctorChange,
  onPaymentChange,
  onStatusTabChange,
  onSearchChange,
  onResetFilters,
}) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      {/* 4-Column Controls Grid */}
      <Grid container spacing={2}>
        {/* 1. Specialty Filter */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              color: "text.secondary",
              display: "block",
              mb: 0.75,
            }}
          >
            التخصص الطبي
          </Typography>
          <TextField
            select
            fullWidth
            size="small"
            value={selectedSpecialty}
            onChange={(e) => onSpecialtyChange(e.target.value)}
            slotProps={{
              select: {
                MenuProps: {
                  anchorOrigin: {
                    vertical: "bottom",
                    horizontal: "right",
                  },
                  transformOrigin: {
                    vertical: "top",
                    horizontal: "right",
                  },
                  slotProps: {
                    paper: {
                      sx: { mt: 1, minWidth: 230 },
                    },
                  },
                },
              },
            }}
          >
            <MenuItem value="all">جميع التخصصات الطبية</MenuItem>
            {specialties.map((s) => (
              <MenuItem key={s.id} value={s.id}>
                {s.name}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        {/* 2. Doctor Filter */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              color: "text.secondary",
              display: "block",
              mb: 0.75,
            }}
          >
            الطبيب المعالج (Doctor)
          </Typography>
          <TextField
            select
            fullWidth
            size="small"
            value={selectedDoctor}
            onChange={(e) => onDoctorChange(e.target.value)}
            sx={{
              bgcolor: "#ffffff",
              borderRadius: "10px",
              "& .MuiOutlinedInput-root": { borderRadius: "10px" },
            }}
          >
            <MenuItem value="all">جميع الأطباء في العيادة</MenuItem>
            {doctors.map((d) => (
              <MenuItem key={d.id} value={d.id}>
                {d.name} {d.title ? `(${d.title})` : ""}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        {/* 3. Payment Status Filter */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              color: "text.secondary",
              display: "block",
              mb: 0.75,
            }}
          >
            حالة السداد (Payment)
          </Typography>
          <TextField
            select
            fullWidth
            size="small"
            value={selectedPayment}
            onChange={(e) => onPaymentChange(e.target.value)}
            sx={{
              bgcolor: "#ffffff",
              borderRadius: "10px",
              "& .MuiOutlinedInput-root": { borderRadius: "10px" },
            }}
          >
            <MenuItem value="all">الكل (المسدد وغير المسدد)</MenuItem>
            <MenuItem value="unpaid">غير مسدد (Unpaid) - بحاجة لتحصيل</MenuItem>
            <MenuItem value="paid">تم السداد (Paid)</MenuItem>
          </TextField>
        </Grid>

        {/* 4. Search Filter */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 700,
              color: "text.secondary",
              display: "block",
              mb: 0.75,
            }}
          >
            بحث سريع عن مريض (Search)
          </Typography>
          <TextField
            fullWidth
            size="small"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="اسم المريض، رقم الملف، الجوال..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "text.secondary", fontSize: 20 }} />
                </InputAdornment>
              ),
            }}
            sx={{
              bgcolor: "#ffffff",
              borderRadius: "10px",
              "& .MuiOutlinedInput-root": { borderRadius: "10px" },
            }}
          />
        </Grid>
      </Grid>

      {/* Results summary and Status Tabs Row */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "center" },
          gap: 2,
          pt: 1.5,
          borderTop: "1px solid var(--border-subtle, #e4ebe9)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            flexWrap: "wrap",
          }}
        >
          <Typography
            variant="body2"
            sx={{ fontWeight: 700, color: "text.secondary" }}
          >
            النتائج المطابقة:
          </Typography>
          <Chip
            label={`${totalResults} مواعيد`}
            size="small"
            sx={{
              fontWeight: 800,
              bgcolor: "var(--surface-container-low, #e5f8f3)",
              color: "primary.main",
            }}
          />
          <Button
            size="small"
            variant="text"
            onClick={onResetFilters}
            startIcon={<RestartAltIcon />}
            sx={{
              color: "text.secondary",
              fontWeight: 600,
              fontSize: "0.8rem",
            }}
          >
            إعادة ضبط كافة الفلاتر
          </Button>
        </Box>

        {/* Status Tabs */}
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          <Button
            size="small"
            variant={statusTab === "all" ? "contained" : "outlined"}
            color="primary"
            onClick={() => onStatusTabChange("all")}
            sx={{
              borderRadius: "99px",
              fontWeight: 700,
              px: 2,
              boxShadow: "none",
            }}
          >
            الكل ({counts.all})
          </Button>
          <Button
            size="small"
            variant={statusTab === "scheduled" ? "contained" : "outlined"}
            color="primary"
            onClick={() => onStatusTabChange("scheduled")}
            sx={{
              borderRadius: "99px",
              fontWeight: 700,
              px: 2,
              boxShadow: "none",
            }}
          >
            مجدول / قيد الانتظار ({counts.scheduled})
          </Button>
          <Button
            size="small"
            variant={statusTab === "completed" ? "contained" : "outlined"}
            color="primary"
            onClick={() => onStatusTabChange("completed")}
            sx={{
              borderRadius: "99px",
              fontWeight: 700,
              px: 2,
              boxShadow: "none",
            }}
          >
            مكتمل ({counts.completed})
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
