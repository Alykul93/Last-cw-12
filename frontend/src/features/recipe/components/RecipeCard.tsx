import {
    Box,
    Card,
    CardHeader,
    CardMedia,
    Typography,
    Stack,
    IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import {Link} from "react-router-dom";
import {API_URL} from "../../../constants.ts";
import type {Comments, Recipe, User} from "../../../types";

interface Props {
    recipe: Recipe;
    comments: Comments[];
    currentUser: User | null;
    onDeleteComment: (commentId: string) => void;
}

const RecipeCard = ({recipe, comments, currentUser, onDeleteComment}: Props) => {
    return (
        <Card>
            <CardHeader
                title={recipe.title}
                subheader={
                    <Typography variant="subtitle2">
                        Автор:{" "}
                        <Link
                            to={`/users/${recipe.user._id}`}
                            style={{textDecoration: "none", color: "#1976d2"}}
                        >
                            {recipe.user.displayName}
                        </Link>
                    </Typography>
                }
            />
            {recipe.image && (
                <CardMedia
                    component="img"
                    image={`${API_URL}/${recipe.image}`}
                    alt={recipe.title}
                />
            )}
            <Box sx={{padding: 2}}>
                <Typography variant="body1">
                    <strong>Рецепт:</strong> {recipe.recipe}
                </Typography>
            </Box>
            <Box sx={{padding: 2}}>
                <Typography variant="body1" gutterBottom>
                    <strong>Комментарии:</strong>
                </Typography>
                {comments.length > 0 ? (
                    <Stack spacing={1}>
                        {comments.map((comment) => {
                            const canDelete =
                                currentUser?._id === comment.user._id ||
                                currentUser?._id === recipe.user._id;

                            return (
                                <Box
                                    key={comment._id}
                                    display="flex"
                                    justifyContent="space-between"
                                    alignItems="center"
                                    border="1px solid #ccc"
                                    borderRadius={2}
                                    p={1}
                                >
                                    <Box>
                                        <Typography variant="body2">
                                            <strong>{comment.user.displayName}:</strong> {comment.text}
                                        </Typography>
                                    </Box>
                                    {canDelete && (
                                        <IconButton
                                            size="small"
                                            onClick={() => onDeleteComment(comment._id)}
                                        >
                                            <DeleteIcon fontSize="small"/>
                                        </IconButton>
                                    )}
                                </Box>
                            );
                        })}
                    </Stack>
                ) : (
                    <Typography variant="body2" color="text.secondary">
                        Комментариев нет
                    </Typography>
                )}
            </Box>
        </Card>
    );
};

export default RecipeCard;