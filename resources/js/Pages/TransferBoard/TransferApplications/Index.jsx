import AdminLayout from '@/Layouts/AdminLayout';
import { Link, router } from '@inertiajs/react';
import {
    Eye,
    Filter,
    RotateCcw,
    Search,
} from 'lucide-react';
import { useState } from 'react';

function formatStatus(status) {
    if (!status) {
        return '—';
    }

    const labels = {
        provincial_approved: 'Provincial Approved',
        provincial_rejected: 'Provincial Rejected',
        board_review: 'Board Review',
        approved: 'Board Approved',
        rejected: 'Board Rejected',
        waitlisted: 'Waitlisted',
    };

    return (
        labels[status]
        ?? status
            .replaceAll('_', ' ')
            .replace(/\b\w/g, (letter) => letter.toUpperCase())
    );
}

function statusClasses(status) {
    const classes = {
        provincial_approved:
            'border border-emerald-200 bg-emerald-50 text-emerald-700',

        provincial_rejected:
            'border border-red-200 bg-red-50 text-red-700',

        board_review:
            'border border-amber-200 bg-amber-50 text-amber-700',

        approved:
            'border border-emerald-200 bg-emerald-50 text-emerald-700',

        rejected:
            'border border-red-200 bg-red-50 text-red-700',

        waitlisted:
            'border border-indigo-200 bg-indigo-50 text-indigo-700',
    };

    return (
        classes[status]
        ?? 'border border-slate-200 bg-slate-50 text-slate-700'
    );
}

export default function Index({
    applications,
    filters = {},
    statuses = [],
    zones = [],
}) {
    const [form, setForm] = useState({
        search: filters.search ?? '',
        status: filters.status ?? '',
        zone_id: filters.zone_id ?? '',
    });

    const submit = (event) => {
        event.preventDefault();

        router.get(
            route(
                'transfer-board.transfer-applications.index'
            ),
            form,
            {
                preserveState: true,
                replace: true,
            }
        );
    };

    const resetFilters = () => {
        setForm({
            search: '',
            status: '',
            zone_id: '',
        });

        router.get(
            route(
                'transfer-board.transfer-applications.index'
            ),
            {},
            {
                preserveState: false,
                replace: true,
            }
        );
    };

    return (
        <AdminLayout
            title="Transfer Board Applications"
            header={
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Transfer Board Applications
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        View applications approved or rejected by the
                        Provincial Director and process applications
                        forwarded for Transfer Board review.
                    </p>
                </div>
            }
        >
            <form
                onSubmit={submit}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
                <div className="grid gap-4 lg:grid-cols-4">
                    <div className="lg:col-span-2">
                        <label className="text-sm font-semibold text-slate-700">
                            Search
                        </label>

                        <div className="relative mt-1">
                            <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />

                            <input
                                type="text"
                                value={form.search}
                                onChange={(event) =>
                                    setForm({
                                        ...form,
                                        search: event.target.value,
                                    })
                                }
                                placeholder="Application number, principal, NIC or school"
                                className="block w-full rounded-xl border-slate-300 pl-10"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-semibold text-slate-700">
                            Status
                        </label>

                        <select
                            value={form.status}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    status: event.target.value,
                                })
                            }
                            className="mt-1 block w-full rounded-xl border-slate-300"
                        >
                            <option value="">
                                All statuses
                            </option>

                            {statuses.map((status) => (
                                <option
                                    key={status}
                                    value={status}
                                >
                                    {formatStatus(status)}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="text-sm font-semibold text-slate-700">
                            Zone
                        </label>

                        <select
                            value={form.zone_id}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    zone_id: event.target.value,
                                })
                            }
                            className="mt-1 block w-full rounded-xl border-slate-300"
                        >
                            <option value="">
                                All Zones
                            </option>

                            {zones.map((zone) => (
                                <option
                                    key={zone.id}
                                    value={zone.id}
                                >
                                    {zone.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="mt-4 flex flex-wrap justify-end gap-3">
                    <button
                        type="button"
                        onClick={resetFilters}
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                        <RotateCcw className="h-4 w-4" />

                        Reset
                    </button>

                    <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                    >
                        <Filter className="h-4 w-4" />

                        Apply Filters
                    </button>
                </div>
            </form>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                {[
                                    'Application',
                                    'Principal',
                                    'Current School',
                                    'Zone',
                                    'Provincial Decision',
                                    'Status',
                                    'Action',
                                ].map((heading) => (
                                    <th
                                        key={heading}
                                        className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide text-slate-500"
                                    >
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100 bg-white">
                            {applications.data.map(
                                (application) => {
                                    const isProvincialRejected =
                                        application.status
                                        === 'provincial_rejected';

                                    return (
                                        <tr
                                            key={application.id}
                                            className="transition hover:bg-slate-50"
                                        >
                                            <td className="px-5 py-4">
                                                <p className="whitespace-nowrap text-sm font-bold text-slate-900">
                                                    {
                                                        application.application_number
                                                    }
                                                </p>

                                                {application
                                                    .transfer_cycle
                                                    ?.name && (
                                                    <p className="mt-1 text-xs text-slate-500">
                                                        {
                                                            application
                                                                .transfer_cycle
                                                                .name
                                                        }
                                                    </p>
                                                )}
                                            </td>

                                            <td className="px-5 py-4">
                                                <p className="text-sm font-semibold text-slate-900">
                                                    {
                                                        application.principal_name
                                                    }
                                                </p>

                                                <p className="mt-1 text-xs text-slate-500">
                                                    {
                                                        application.nic
                                                    }
                                                </p>
                                            </td>

                                            <td className="px-5 py-4">
                                                <p className="text-sm text-slate-700">
                                                    {
                                                        application
                                                            .current_school
                                                            ?.name
                                                        ?? '—'
                                                    }
                                                </p>

                                                {application
                                                    .current_school
                                                    ?.census_number && (
                                                    <p className="mt-1 text-xs text-slate-500">
                                                        Census:{' '}
                                                        {
                                                            application
                                                                .current_school
                                                                .census_number
                                                        }
                                                    </p>
                                                )}
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                                                {
                                                    application
                                                        .origin_zone
                                                        ?.name
                                                    ?? '—'
                                                }
                                            </td>

                                            <td className="px-5 py-4">
                                                {application.provincial_review ? (
                                                    <div>
                                                        <span
                                                            className={[
                                                                'inline-flex rounded-full px-3 py-1 text-xs font-semibold',
                                                                application
                                                                    .provincial_review
                                                                    .decision
                                                                === 'rejected'
                                                                    ? 'bg-red-50 text-red-700'
                                                                    : application
                                                                          .provincial_review
                                                                          .decision
                                                                      === 'approved'
                                                                    ? 'bg-emerald-50 text-emerald-700'
                                                                    : 'bg-slate-100 text-slate-700',
                                                            ].join(
                                                                ' '
                                                            )}
                                                        >
                                                            {formatStatus(
                                                                application
                                                                    .provincial_review
                                                                    .decision
                                                            )}
                                                        </span>

                                                        {application
                                                            .provincial_review
                                                            .reviewer
                                                            ?.name && (
                                                            <p className="mt-1 text-xs text-slate-500">
                                                                By{' '}
                                                                {
                                                                    application
                                                                        .provincial_review
                                                                        .reviewer
                                                                        .name
                                                                }
                                                            </p>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <span className="text-sm text-slate-400">
                                                        —
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span
                                                    className={[
                                                        'inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold',
                                                        statusClasses(
                                                            application.status
                                                        ),
                                                    ].join(
                                                        ' '
                                                    )}
                                                >
                                                    {formatStatus(
                                                        application.status
                                                    )}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <Link
                                                    href={route(
                                                        'transfer-board.transfer-applications.show',
                                                        application.id
                                                    )}
                                                    className={[
                                                        'inline-flex items-center gap-2 text-sm font-semibold',
                                                        isProvincialRejected
                                                            ? 'text-slate-700 hover:text-slate-950'
                                                            : 'text-indigo-700 hover:text-indigo-900',
                                                    ].join(
                                                        ' '
                                                    )}
                                                >
                                                    <Eye className="h-4 w-4" />

                                                    {isProvincialRejected
                                                        ? 'View'
                                                        : 'Review'}
                                                </Link>
                                            </td>
                                        </tr>
                                    );
                                }
                            )}

                            {applications.data.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="7"
                                        className="px-5 py-12 text-center"
                                    >
                                        <p className="font-semibold text-slate-700">
                                            No Transfer Board
                                            applications found.
                                        </p>

                                        <p className="mt-1 text-sm text-slate-500">
                                            Try changing the search
                                            criteria or filters.
                                        </p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {applications.links?.length > 3 && (
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-5 py-4">
                        <p className="text-sm text-slate-500">
                            Showing{' '}
                            <strong className="text-slate-700">
                                {applications.from ?? 0}
                            </strong>{' '}
                            to{' '}
                            <strong className="text-slate-700">
                                {applications.to ?? 0}
                            </strong>{' '}
                            of{' '}
                            <strong className="text-slate-700">
                                {applications.total ?? 0}
                            </strong>{' '}
                            applications
                        </p>

                        <div className="flex flex-wrap gap-1">
                            {applications.links.map(
                                (link, index) => {
                                    if (!link.url) {
                                        return (
                                            <span
                                                key={index}
                                                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-400"
                                                dangerouslySetInnerHTML={{
                                                    __html:
                                                        link.label,
                                                }}
                                            />
                                        );
                                    }

                                    return (
                                        <Link
                                            key={index}
                                            href={
                                                link.url
                                            }
                                            preserveScroll
                                            preserveState
                                            className={[
                                                'rounded-lg border px-3 py-2 text-sm font-medium transition',
                                                link.active
                                                    ? 'border-indigo-600 bg-indigo-600 text-white'
                                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
                                            ].join(
                                                ' '
                                            )}
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    link.label,
                                            }}
                                        />
                                    );
                                }
                            )}
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
