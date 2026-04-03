import {
  Table, TableBody, TableCell, TableHead,
  TableRow, IconButton, Typography
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useStore } from "../store/useStore";

export default function TransactionList({ setEditData, data }) {
  const { transactions, deleteTransaction, role } = useStore();

  // 🔹 Use filtered/sorted data if available
  const list = data && data.length >= 0 ? data : transactions;

  return (
    <>
      {list.length === 0 ? (
        <Typography align="center" sx={{ mt: 2 }}>
          No transactions found
        </Typography>
      ) : (
        <Table>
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
                  transition: "0.2s",
                  "&:hover": {
                    backgroundColor: "rgba(0,0,0,0.04)"
                  }
                }}
              >
                {/* DATE */}
                <TableCell>{t.date}</TableCell>

                {/* 🔥 AMOUNT WITH COLOR HIGHLIGHT */}
                <TableCell
                  sx={{
                    color: t.type === "income" ? "green" : "red",
                    fontWeight: 600
                  }}
                >
                  ₹{t.amount}
                </TableCell>

                {/* CATEGORY */}
                <TableCell>{t.category}</TableCell>

                {/* TYPE */}
                <TableCell
                  sx={{
                    textTransform: "capitalize",
                    color: t.type === "income" ? "green" : "red"
                  }}
                >
                  {t.type}
                </TableCell>

                {/* ACTIONS */}
                {role === "admin" && (
                  <TableCell>
                    <IconButton
                      onClick={() => setEditData(t)}
                      size="small"
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                      onClick={() => deleteTransaction(t.id)}
                      size="small"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </>
  );
}