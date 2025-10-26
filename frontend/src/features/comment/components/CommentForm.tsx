import { Stack, TextField, Button } from "@mui/material";
import type {FormEvent} from "react";


interface Props {
    text: string;
    onChange: (value: string) => void;
    onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

const CommentForm = ({ text, onChange, onSubmit }: Props) => {
    return (
        <Stack
            spacing={2}
            component="form"
            onSubmit={onSubmit}
            sx={{ mt: 2 }}
        >
            <TextField
                label="Оставьте комментарий"
                value={text}
                onChange={(e) => onChange(e.target.value)}
                fullWidth
                multiline
                minRows={2}
            />
            <Button type="submit" variant="contained">
                Отправить
            </Button>
        </Stack>
    );
};

export default CommentForm;