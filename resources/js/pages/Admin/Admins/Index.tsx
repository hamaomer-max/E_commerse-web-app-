import DataTable from '@/components/DataTable/DataTable';
import AppLayout from '@/layouts/app-layout';
import { Head, router, usePage } from '@inertiajs/react';
import { Key, User } from 'lucide-react';

export default function AdminIndex() {
    const { admins, filters, can } = usePage().props;

    const columns = [
        {
            key: 'index',
            label: '#',
            sortable: false,
            type: 'IndexColumn',
            width: '80px',
            render: (item: any, index: number) => {
                const page = Number(filters.page) || 1;
                const perPage = Number(filters.perPage) || 10;
                return (page - 1) * perPage + index + 1;
            },
        },
        { key: 'avatar', label: 'Avatar', sortable: false, type: 'image', design: 'circle' },
        { key: 'name', label: 'Name', sortable: true },
        { key: 'email', label: 'Email', sortable: true },
        { key: 'phone', label: 'Phone', sortable: true },
        { key: 'created_at', label: 'Created At', sortable: true },
    ];

    const handleDelete = (id: string) => {
        router.delete(route('admin.admins.destroy', id), {
            preserveScroll: true,
        });
    };

    return (
        <AppLayout>
            <Head title="Admins" />
            <div className='py-6'>
            <div className="mx-auto">
                <DataTable
                    data={admins}
                    columns={columns}
                    resourceName="Admins"
                    singularName="Admin"
                    routeName="admin.admins.index"
                    filters={filters}
                    canViewResource={true}
                    canCreateResource={can.create}
                    canEditResource={can.edit}
                    canDeleteResource={can.delete}
                    viewRoute="admin.admins.show"
                    createRoute="admin.admins.create"
                    editRoute="admin.admins.edit"
                    onDelete={handleDelete}
                    icon={User}
                />
            </div>
            </div>
        </AppLayout>
    );
}
