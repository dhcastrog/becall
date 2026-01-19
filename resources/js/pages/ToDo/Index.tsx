import { Head, router, useForm } from '@inertiajs/react';
import { Edit, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

interface Todo {
    id: number;
    title: string;
    description: string;
    created_at: string;
    due_date: string | null;
    status: 'pendiente' | 'en progreso' | 'completada';
}

interface Props {
    todos: Todo[];
}

export default function Index({ todos }: Props) {
    const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

    const createForm = useForm({
        title: '',
        description: '',
        due_date: '',
        status: 'pendiente' as 'pendiente' | 'en progreso' | 'completada',
    });

    const editForm = useForm({
        title: '',
        description: '',
        due_date: '',
        status: 'pendiente' as 'pendiente' | 'en progreso' | 'completada',
    });

    const handleCreateSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createForm.post('/todo', {
            onSuccess: () => createForm.reset(),
        });
    };

    const handleEditSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingTodo) {
            editForm.put(`/todo/${editingTodo.id}`, {
                onSuccess: () => {
                    setIsEditDialogOpen(false);
                    setEditingTodo(null);
                },
            });
        }
    };

    const openEditDialog = (todo: Todo) => {
        setEditingTodo(todo);
        editForm.setData({
            title: todo.title,
            description: todo.description,
            due_date: todo.due_date || '',
            status: todo.status,
        });
        setIsEditDialogOpen(true);
    };

    const handleDelete = (todo: Todo) => {
        if (confirm('Are you sure you want to delete this ToDo?')) {
            router.delete(`/todo/${todo.id}`);
        }
    };

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'ToDo',
            href: '/todo',
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="ToDo" />

            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <div className="md:col-span-1">
                        <Card>
                            <CardHeader>
                                <CardTitle>Add New ToDo</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleCreateSubmit} className="space-y-4">
                                    <div>
                                        <Label htmlFor="title">Title</Label>
                                        <Input
                                            id="title"
                                            value={createForm.data.title}
                                            onChange={(e) => createForm.setData('title', e.target.value)}
                                            required
                                        />
                                        {createForm.errors.title && <p className="text-sm text-red-600">{createForm.errors.title}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="description">Description</Label>
                                        <Textarea
                                            id="description"
                                            value={createForm.data.description}
                                            onChange={(e) => createForm.setData('description', e.target.value)}
                                        />
                                        {createForm.errors.description && <p className="text-sm text-red-600">{createForm.errors.description}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="due_date">Due Date</Label>
                                        <Input
                                            id="due_date"
                                            type="date"
                                            value={createForm.data.due_date}
                                            onChange={(e) => createForm.setData('due_date', e.target.value)}
                                        />
                                        {createForm.errors.due_date && <p className="text-sm text-red-600">{createForm.errors.due_date}</p>}
                                    </div>
                                    <div>
                                        <Label htmlFor="status">Status</Label>
                                        <Select value={createForm.data.status} onValueChange={(value) => createForm.setData('status', value as any)}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="pendiente">Pendiente</SelectItem>
                                                <SelectItem value="en progreso">En Progreso</SelectItem>
                                                <SelectItem value="completada">Completada</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {createForm.errors.status && <p className="text-sm text-red-600">{createForm.errors.status}</p>}
                                    </div>
                                    <Button type="submit" disabled={createForm.processing}>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Add ToDo
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>
                    <div className="md:col-span-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>ToDo List</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {todos.map((todo) => (
                                        <div key={todo.id} className="rounded-lg border p-4">
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <h3 className="font-semibold">{todo.title}</h3>
                                                    <p className="text-sm text-gray-600">{todo.description}</p>
                                                    <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                                                        <span>Created: {new Date(todo.created_at).toLocaleDateString()}</span>
                                                        {todo.due_date && <span>Due: {new Date(todo.due_date).toLocaleDateString()}</span>}
                                                        <span>Status: {todo.status}</span>
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Button variant="outline" size="sm" onClick={() => openEditDialog(todo)}>
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="outline" size="sm" onClick={() => handleDelete(todo)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit ToDo</DialogTitle>
                        <DialogDescription>Make changes to your ToDo here.</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleEditSubmit} className="space-y-4">
                        <div>
                            <Label htmlFor="edit-title">Title</Label>
                            <Input
                                id="edit-title"
                                value={editForm.data.title}
                                onChange={(e) => editForm.setData('title', e.target.value)}
                                required
                            />
                            {editForm.errors.title && <p className="text-sm text-red-600">{editForm.errors.title}</p>}
                        </div>
                        <div>
                            <Label htmlFor="edit-description">Description</Label>
                            <Textarea
                                id="edit-description"
                                value={editForm.data.description}
                                onChange={(e) => editForm.setData('description', e.target.value)}
                            />
                            {editForm.errors.description && <p className="text-sm text-red-600">{editForm.errors.description}</p>}
                        </div>
                        <div>
                            <Label htmlFor="edit-due_date">Due Date</Label>
                            <Input
                                id="edit-due_date"
                                type="date"
                                value={editForm.data.due_date}
                                onChange={(e) => editForm.setData('due_date', e.target.value)}
                            />
                            {editForm.errors.due_date && <p className="text-sm text-red-600">{editForm.errors.due_date}</p>}
                        </div>
                        <div>
                            <Label htmlFor="edit-status">Status</Label>
                            <Select value={editForm.data.status} onValueChange={(value) => editForm.setData('status', value as any)}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="pendiente">Pendiente</SelectItem>
                                    <SelectItem value="en progreso">En Progreso</SelectItem>
                                    <SelectItem value="completada">Completada</SelectItem>
                                </SelectContent>
                            </Select>
                            {editForm.errors.status && <p className="text-sm text-red-600">{editForm.errors.status}</p>}
                        </div>
                        <DialogFooter>
                            <Button type="submit" disabled={editForm.processing}>Save changes</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}