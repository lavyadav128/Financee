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
      elevation={0}
      sx={{
        borderRadius: "16px",
        overflow: "hidden",
        background: "#f0fdfa",
        border: "1px solid #ccfbf1"
      }}
    >
      {list.length === 0 ? (
        <Typography align="center" sx={{ p: 3, color: "#64748b" }}>
          No transactions found
        </Typography>
      ) : (
        <TableContainer>
          <Table stickyHeader>

            {/* 🔹 HEADER */}
            <TableHead>
              <TableRow>
                {["Date", "Amount", "Category", "Type"].map((h) => (
                  <TableCell
                    key={h}
                    sx={{
                      fontWeight: 600,
                      background: "#e6fffa",
                      color: "#334155",
                      borderBottom: "1px solid #ccfbf1"
                    }}
                  >
                    {h}
                  </TableCell>
                ))}

                {role === "admin" && (
                  <TableCell
                    sx={{
                      fontWeight: 600,
                      background: "#e6fffa",
                      color: "#334155",
                      borderBottom: "1px solid #ccfbf1"
                    }}
                  >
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
                    transition: "0.2s",
                    "&:hover": {
                      backgroundColor: "#f8fafc" // subtle neutral hover
                    }
                  }}
                >
                  {/* DATE */}
                  <TableCell>
                    <Typography variant="body2" color="#475569">
                      {t.date}
                    </Typography>
                  </TableCell>

                  {/* AMOUNT */}
                  <TableCell>
                    <Typography fontWeight={600} color="#1f2937">
                      ₹{t.amount}
                    </Typography>
                  </TableCell>

                  {/* CATEGORY */}
                  <TableCell>
                    <Chip
                      label={t.category}
                      size="small"
                      sx={{
                        backgroundColor: "#ecfdf5",
                        color: "#334155",
                        fontWeight: 500
                      }}
                    />
                  </TableCell>

                  {/* TYPE */}
                  <TableCell>
                    <Chip
                      label={t.type}
                      size="small"
                      sx={{
                        textTransform: "capitalize",
                        backgroundColor: "#f1f5f9",
                        color: "#475569",
                        fontWeight: 500
                      }}
                    />
                  </TableCell>

                  {/* ACTIONS */}
                  {role === "admin" && (
                    <TableCell>
                      <IconButton
                        onClick={() => setEditData(t)}
                        sx={{
                          color: "#64748b",
                          "&:hover": {
                            backgroundColor: "#e2e8f0"
                          }
                        }}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>

                      <IconButton
                        onClick={() => deleteTransaction(t.id)}
                        sx={{
                          color: "#64748b",
                          "&:hover": {
                            backgroundColor: "#e2e8f0"
                          }
                        }}
                      >
                        <DeleteIcon fontSize="small" />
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