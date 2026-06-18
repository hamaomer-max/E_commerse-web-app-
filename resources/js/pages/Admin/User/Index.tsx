import DataTable from '@/components/DataTable/DataTable';
import AppLayout from '@/layouts/app-layout';
import { Head, router, usePage } from '@inertiajs/react';
import { User } from 'lucide-react';

export default function UserIndex() {
    const { users, filters, can } = usePage().props;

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
        { key: 'name', label: 'Name', sortable: true },
        { key: 'email', label: 'Email', sortable: true },
        { key: 'phone', label: 'Phone', sortable: true },
        { key: 'created_at', label: 'Created At', sortable: true },
    ];

    const handleDelete = (id: string) => {
        router.delete(route('admin.users.destroy', id), {
            preserveScroll: true,
        });
    };

    return (
        <AppLayout>
            <Head title="Users" />
            <div className='py-6'>
            <div className="mx-auto">
                <DataTable
                    data={users}
                    columns={columns}
                    resourceName="Users"
                    singularName="User"
                    routeName="admin.users.index"
                    filters={filters}
                    canViewResource={false}
                    canCreateResource={can.create}
                    canEditResource={can.edit}
                    canDeleteResource={can.delete}
                    viewRoute="admin.users.show"
                    createRoute="admin.users.create"
                    editRoute="admin.users.edit"
                    onDelete={handleDelete}
                    icon={User}
                />
            </div>
            </div>
        </AppLayout>
    );
}
