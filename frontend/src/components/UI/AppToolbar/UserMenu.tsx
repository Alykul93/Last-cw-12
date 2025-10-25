



import type { User } from "../../../types";
import { type FC, useState } from "react";
import {
    Box,
    Button,
    Avatar,
    Menu,
    MenuItem,
} from "@mui/material";
import { NavLink } from "react-router-dom";
import type { MouseEvent } from "react";
import { useAppDispatch } from "../../../app/hooks.ts";
import { Logout } from "../../../features/users/usersThunk.ts";
import { API_URL } from "../../../constants.ts";

interface Props {
    user: User;
}

const UserMenu: FC<Props> = ({ user }) => {
    const dispatch = useAppDispatch();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const cardImage = user.avatar
        ? user.avatar.startsWith("http")
            ? user.avatar
            : `${API_URL}/${user.avatar}`
        : null;

    const handleClick = (e: MouseEvent<HTMLElement>) => {
        setAnchorEl(e.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = async () => {
        await dispatch(Logout());
    };

    return (
        <>
            <Box display="flex" alignItems="center" gap={1}>
                <Button
                    onClick={handleClick}
                    color="inherit"
                    sx={{
                        textTransform: "none",
                        maxWidth: 180,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        fontWeight: 500,
                    }}
                >
                    Hi,{user.displayName}
                </Button>

                {cardImage && (
                    <Avatar
                        src={cardImage}
                        alt="avatar"
                        sx={{ width: 32, height: 32 }}
                    />
                )}
            </Box>

            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
                <MenuItem>Profile</MenuItem>
                <MenuItem component={NavLink} to="/new-artist">Add New Artist</MenuItem>
                <MenuItem component={NavLink} to="/new-album">Add New Album</MenuItem>
                <MenuItem component={NavLink} to="/new-track">Add New Track</MenuItem>
                <MenuItem component={NavLink} to="/trackhistory">Track History</MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </Menu>
        </>
    );
};

export default UserMenu;