import { useState, useEffect } from 'react';
import {
    Box, Button, Stack, Typography, Switch, Modal,
    TextField, FormControl, FormControlLabel,
} from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import { DataGrid } from '@mui/x-data-grid';
import { fetchArticles, createArticle, updateArticle, deleteArticle } from '../../services/ArticleService';

const modalStyle = {
    position: 'absolute', top: '50%', left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 600, bgcolor: 'background.paper',
    border: '2px solid #000', boxShadow: 24, p: 4,
};

const emptyArticle = {
    name: '', title: '', content: '', author: '', category: '', isPublished: false,
};

const DashArticleListPage = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editArticleId, setEditArticleId] = useState(null);
    const [form, setForm] = useState(emptyArticle);

    const userType = localStorage.getItem('type');
    const isEditor = userType === 'editor';

    const loadArticles = async () => {
        try {
            setLoading(true);
            const { data } = await fetchArticles();
            setArticles(data.articles);
        } catch (err) {
            console.error('Error fetching articles:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadArticles(); }, []);

    const handleOpen = () => {
        setIsEditing(false);
        setForm(emptyArticle);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setIsEditing(false);
        setEditArticleId(null);
    };

    const handleEdit = (id) => {
        const article = articles.find((a) => a._id === id);
        if (article) {
            setForm({ ...article });
            setEditArticleId(id);
            setIsEditing(true);
            setOpen(true);
        }
    };

    const handleSave = async () => {
        try {
            if (isEditing) {
                await updateArticle(editArticleId, form);
            } else {
                await createArticle(form);
            }
            loadArticles();
            handleClose();
        } catch (err) {
            console.error('Error saving article:', err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this article?')) return;
        try {
            await deleteArticle(id);
            loadArticles();
        } catch (err) {
            console.error('Error deleting article:', err);
        }
    };

    const handleTogglePublished = async (id, isPublished) => {
        try {
            await updateArticle(id, { isPublished: !isPublished });
            loadArticles();
        } catch (err) {
            console.error('Error toggling published:', err);
        }
    };

    const columns = [
        { field: 'name', headerName: 'Slug / Name', flex: 1 },
        { field: 'title', headerName: 'Title', flex: 1.5 },
        { field: 'author', headerName: 'Author', flex: 1 },
        { field: 'category', headerName: 'Category', flex: 1 },
        {
            field: 'isPublished', headerName: 'Published', flex: 0.8,
            renderCell: (params) => (
                <Switch
                    checked={params.row.isPublished}
                    onChange={() => handleTogglePublished(params.row._id, params.row.isPublished)}
                    color="primary"
                />
            ),
        },
        {
            field: 'actions', headerName: 'Actions', flex: 1,
            renderCell: (params) => (
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button variant="contained" size="small" onClick={() => handleEdit(params.row._id)}>
                        Edit
                    </Button>
                    {/* Only admins can delete articles */}
                    {!isEditor && (
                        <Button variant="contained" color="error" size="small" onClick={() => handleDelete(params.row._id)}>
                            Delete
                        </Button>
                    )}
                </Box>
            ),
        },
    ];

    return (
        <>
            <Stack direction="row" sx={{ marginBottom: 5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h2" fontWeight="bold">Articles</Typography>
                <Button
                    variant="contained" color="primary" startIcon={<AddCircleIcon />}
                    onClick={handleOpen}
                    sx={{ position: 'fixed', right: '20px', top: '100px', zIndex: 1000 }}
                >
                    Add Article
                </Button>
            </Stack>

            {/* Add / Edit Modal */}
            <Modal keepMounted open={open} onClose={handleClose}>
                <Box sx={modalStyle}>
                    <Typography variant="h4" component="h2" mb={2}>
                        {isEditing ? 'Edit Article' : 'Add Article'}
                    </Typography>
                    <Stack spacing={2}>
                        <TextField
                            label="Slug / Name" variant="standard" fullWidth
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            helperText="URL-friendly identifier e.g. max-wins-monaco"
                        />
                        <TextField
                            label="Title" variant="standard" fullWidth
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                        />
                        <TextField
                            label="Author" variant="standard" fullWidth
                            value={form.author}
                            onChange={(e) => setForm({ ...form, author: e.target.value })}
                        />
                        <TextField
                            label="Category" variant="standard" fullWidth
                            value={form.category}
                            onChange={(e) => setForm({ ...form, category: e.target.value })}
                        />
                        <TextField
                            label="Content" variant="standard" fullWidth multiline minRows={4}
                            value={form.content}
                            onChange={(e) => setForm({ ...form, content: e.target.value })}
                        />
                        <FormControlLabel
                            control={
                                <Switch
                                    checked={form.isPublished}
                                    onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                                    color="primary"
                                />
                            }
                            label="Published"
                        />
                    </Stack>
                    <Stack direction="row" spacing={2} mt={3}>
                        <Button variant="outlined" onClick={handleClose}>Cancel</Button>
                        <Button variant="contained" onClick={handleSave}>
                            {isEditing ? 'Save Changes' : 'Add'}
                        </Button>
                    </Stack>
                </Box>
            </Modal>

            <Box sx={{ height: 500, width: '100%', mb: 5 }}>
                <DataGrid
                    rows={articles}
                    columns={columns}
                    getRowId={(row) => row._id}
                    loading={loading}
                    pageSize={10}
                    rowsPerPageOptions={[10, 20, 50]}
                    disableSelectionOnClick
                />
            </Box>
        </>
    );
};

export default DashArticleListPage;