import {
    Box,
    Card,
    CardHeader,
    CardMedia,
    Grid,
    styled,
} from "@mui/material";
import type {FC} from "react";
import {API_URL} from "../../../constants.ts";
import {Link} from "react-router-dom";

interface Props {

    user: {
        displayName: string;
        _id: string
    };
    _id: string;
    title: string;
    image: string;
    recipe: string;
}

const GetRecipeItem: FC<Props> = ({
                                      _id,
                                      title,
                                      image,
                                      recipe,
                                      user,
                                  }) => {
    const ImageCardMedia = styled(CardMedia)({
        height: 0,
        paddingTop: "56.25%",
    });

    const cardImage = `${API_URL}/${image}`;

    return (
        <Grid size={{xs: 12, sm: 12, md: 6, lg: 10}}>
            <Card>
                <CardHeader title={title} subheader={`Автор: ${user.displayName}`}/>
                <ImageCardMedia image={cardImage}/>
                <Box sx={{padding: 2}}>
                    <strong>Рецепт:</strong> <Link to={`/user-recipe/${_id}`}>
                    {recipe}
                </Link>
                </Box>
            </Card>
        </Grid>
    );
};

export default GetRecipeItem;