import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Typography,
  Paper,
  Chip,
  TableContainer
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useStore } from "../store/useStore";

export default function TransactionList({ setEditData, data }) {
  const { transactions, deleteTransaction, role } = useStore();

  const list = data && data.length >= 0 ? data : transactions;

  return (
    <Paper
      elevation={3}
      sx={{
        borderRadius: 3,
        overflow: "hidden"
      }}
    >
      {list.length === 0 ? (
        <Typography align="center" sx={{ p: 3 }}>
          No transactions found
        </Typography>
      ) : (
        <TableContainer sx={{ maxHeight: 450 }}>
          <Table stickyHeader>

            {/* 🔹 HEADER */}
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Date</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Amount</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Category</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Type</TableCell>
                {role === "admin" && (
                  <TableCell sx={{ fontWeight: "bold" }}>
                    Actions
                  </TableCell>
                )}
              </TableRow>
            </TableHead>

            {/* 🔹 BODY */}
            <TableBody>
              {list.map((t) => (
                <TableRow
                  key={t.id}
                  sx={{
                    transition: "0.3s",
                    "&:hover": {
                      backgroundColor: "rgba(99,102,241,0.08)",
                      transform: "scale(1.01)"
                    }
                  }}
                >
                  {/* DATE */}
                  <TableCell>
                    <Typography variant="body2">
                      {t.date}
                    </Typography>
                  </TableCell>

                  {/* AMOUNT */}
                  <TableCell>
                    <Typography
                      fontWeight="bold"
                      color={t.type === "income" ? "green" : "red"}
                    >
                      ₹{t.amount}
                    </Typography>
                  </TableCell>

                  {/* CATEGORY */}
                  <TableCell>
                    <Chip
                      label={t.category}
                      sx={{
                        backgroundColor: "#eef2ff",
                        color: "#4f46e5",
                        fontWeight: 500
                      }}
                    />
                  </TableCell>

                  {/* TYPE */}
                  <TableCell>
                    <Chip
                      label={t.type}
                      color={t.type === "income" ? "success" : "error"}
                      size="small"
                      sx={{ textTransform: "capitalize" }}
                    />
                  </TableCell>

                  {/* ACTIONS */}
                  {role === "admin" && (
                    <TableCell>
                      <IconButton
                        onClick={() => setEditData(t)}
                        sx={{
                          color: "#6366F1",
                          "&:hover": { transform: "scale(1.2)" }
                        }}
                      >
                        <EditIcon />
                      </IconButton>

                      <IconButton
                        onClick={() => deleteTransaction(t.id)}
                        sx={{
                          color: "#EF4444",
                          "&:hover": { transform: "scale(1.2)" }
                        }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>

          </Table>
        </TableContainer>
      )}
    </Paper>
  );
}