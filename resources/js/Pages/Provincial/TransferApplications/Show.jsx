import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import AdminLayout from '@/Layouts/AdminLayout';
import { Link, useForm } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowLeft,
    CheckCircle2,
    Download,
    Eye,
    PlayCircle,
    RotateCcw,
    ShieldCheck,
    XCircle,
} from 'lucide-react';

function formatStatus(status) {
    if (!status) {
        return '—';
    }

    const labels = {
        zonal_approved: 'Zonal Approved',
        zonal_rejected: 'Zonal Rejected',
        provincial_review: 'Provincial Review',
        provincial_approved: 'Provincial Approved',
        provincial_rejected: 'Provincial Rejected',
        returned_to_zone: 'Returned to Zone',
        approved: 'Approved',
        rejected: 'Rejected',
        returned: 'Returned',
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
        zonal_approved:
            'border-emerald-200 bg-emerald-50 text-emerald-700',

        zonal_rejected:
            'border-red-200 bg-red-50 text-red-700',

        provincial_review:
            'border-amber-200 bg-amber-50 text-amber-700',

        provincial_approved:
            'border-emerald-200 bg-emerald-50 text-emerald-700',

        provincial_rejected:
            'border-red-200 bg-red-50 text-red-700',

        returned_to_zone:
            'border-violet-200 bg-violet-50 text-violet-700',
    };

    return (
        classes[status]
        ?? 'border-slate-200 bg-slate-50 text-slate-700'
    );
}

function Detail({
    label,
    value,
}) {
    return (
        <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {label}
            </p>

            <p className="mt-1 whitespace-pre-line text-sm font-medium text-slate-900">
                {value || '—'}
            </p>
        </div>
    );
}

export default function Show({
    application,
    can = {},
}) {
    const isZonalRejected =
        application.status === 'zonal_rejected';

    const isZonalApproved =
        application.status === 'zonal_approved';

    const approveForm = useForm({
        recommendation:
            'Recommended for Transfer Board consideration.',
        remarks: '',
    });

    const rejectForm = useForm({
        recommendation: 'Not Recommended',
        remarks: '',
        rejection_reason: '',
    });

    const returnForm = useForm({
        remarks: '',
        return_reason: '',
    });

    const startReview = () => {
        approveForm.post(
            route(
                'provincial.transfer-applications.start-review',
                application.id
            ),
            {
                preserveScroll: true,
            }
        );
    };

    return (
        <AdminLayout
            title="Provincial Application Review"
            header={
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">
                            Provincial Application Review
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            {application.application_number}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href={route(
                                'provincial.transfer-applications.index'
                            )}
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back
                        </Link>

                        {application.pdf_path && (
                            <a
                                href={route(
                                    'provincial.transfer-applications.pdf',
                                    application.id
                                )}
                                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
                            >
                                <Download className="h-4 w-4" />
                                Download PDF
                            </a>
                        )}
                    </div>
                </div>
            }
        >
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm font-semibold text-slate-500">
                            Current Status
                        </p>

                        <div
                            className={[
                                'mt-2 inline-flex rounded-xl border px-4 py-2 text-base font-bold',
                                statusClasses(
                                    application.status
                                ),
                            ].join(' ')}
                        >
                            {formatStatus(
                                application.status
                            )}
                        </div>
                    </div>

                    {can.start_review && (
                        <button
                            type="button"
                            onClick={startReview}
                            disabled={
                                approveForm.processing
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <PlayCircle className="h-5 w-5" />

                            {approveForm.processing
                                ? 'Starting Review...'
                                : 'Start Provincial Review'}
                        </button>
                    )}
                </div>
            </section>

            {isZonalRejected && (
                <section className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">
                    <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700">
                            <AlertTriangle className="h-6 w-6" />
                        </div>

                        <div>
                            <h2 className="font-bold text-red-900">
                                Rejected by Zonal Director
                            </h2>

                            <p className="mt-1 text-sm leading-6 text-red-800">
                                This application was rejected during
                                Zonal review. It is available to the
                                Provincial Director for oversight and
                                review of the Zonal decision.
                            </p>

                            <p className="mt-2 text-sm font-semibold text-red-900">
                                Provincial processing cannot be
                                started directly from this status.
                            </p>
                        </div>
                    </div>
                </section>
            )}

            {isZonalApproved && (
                <section className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                    <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                            <CheckCircle2 className="h-6 w-6" />
                        </div>

                        <div>
                            <h2 className="font-bold text-emerald-900">
                                Approved by Zonal Director
                            </h2>

                            <p className="mt-1 text-sm text-emerald-800">
                                The Zonal review has been completed
                                successfully and the application is
                                ready for Provincial review.
                            </p>
                        </div>
                    </div>
                </section>
            )}

            <div className="mt-6 grid gap-6 xl:grid-cols-3">
                <div className="space-y-6 xl:col-span-2">
                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900">
                            Principal and Appointment
                        </h3>

                        <div className="mt-5 grid gap-5 sm:grid-cols-2">
                            <Detail
                                label="Principal Name"
                                value={
                                    application.principal_name
                                }
                            />

                            <Detail
                                label="NIC"
                                value={
                                    application.nic
                                }
                            />

                            <Detail
                                label="Employee Number"
                                value={
                                    application.employee_number
                                }
                            />

                            <Detail
                                label="Designation"
                                value={
                                    application.current_designation
                                }
                            />

                            <Detail
                                label="Service Grade"
                                value={
                                    application.service_grade
                                }
                            />

                            <Detail
                                label="Current School"
                                value={
                                    application.current_school
                                        ?.name
                                }
                            />

                            <Detail
                                label="School Census Number"
                                value={
                                    application.current_school
                                        ?.census_number
                                }
                            />

                            <Detail
                                label="Origin Zone"
                                value={
                                    application.origin_zone
                                        ?.name
                                }
                            />

                            <Detail
                                label="Service Months"
                                value={
                                    application.current_school_service_months
                                }
                            />

                            <Detail
                                label="Transfer Cycle"
                                value={
                                    application.transfer_cycle
                                        ?.name
                                }
                            />
                        </div>
                    </section>

                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900">
                            Transfer Request
                        </h3>

                        <div className="mt-5 space-y-5">
                            <Detail
                                label="Transfer Reason"
                                value={
                                    application.transfer_reason
                                }
                            />

                            <Detail
                                label="Reason Details"
                                value={
                                    application.reason_details
                                }
                            />

                            <Detail
                                label="Principal Remarks"
                                value={
                                    application.principal_remarks
                                }
                            />
                        </div>
                    </section>

                    <section
                        className={[
                            'rounded-2xl border p-6',
                            isZonalRejected
                                ? 'border-red-200 bg-red-50/60'
                                : 'border-blue-200 bg-blue-50',
                        ].join(' ')}
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900">
                                    Zonal Director Review
                                </h3>

                                <p className="mt-1 text-sm text-slate-600">
                                    Recommendation and decision
                                    recorded at Zonal level.
                                </p>
                            </div>

                            {application.zonal_review
                                ?.decision && (
                                <span
                                    className={[
                                        'rounded-full px-3 py-1 text-xs font-bold',
                                        application.zonal_review
                                            .decision
                                        === 'rejected'
                                            ? 'bg-red-100 text-red-700'
                                            : application
                                                  .zonal_review
                                                  .decision
                                              === 'approved'
                                            ? 'bg-emerald-100 text-emerald-700'
                                            : 'bg-slate-100 text-slate-700',
                                    ].join(' ')}
                                >
                                    {formatStatus(
                                        application
                                            .zonal_review
                                            .decision
                                    )}
                                </span>
                            )}
                        </div>

                        {application.zonal_review ? (
                            <div className="mt-5 grid gap-5 sm:grid-cols-2">
                                <Detail
                                    label="Decision"
                                    value={formatStatus(
                                        application
                                            .zonal_review
                                            .decision
                                    )}
                                />

                                <Detail
                                    label="Recommendation"
                                    value={
                                        application
                                            .zonal_review
                                            .recommendation
                                    }
                                />

                                <Detail
                                    label="Reviewed By"
                                    value={
                                        application
                                            .zonal_review
                                            .reviewer
                                            ?.name
                                    }
                                />

                                <Detail
                                    label="Reviewer Email"
                                    value={
                                        application
                                            .zonal_review
                                            .reviewer
                                            ?.email
                                    }
                                />

                                {application
                                    .zonal_review
                                    .rejection_reason && (
                                    <div className="sm:col-span-2 rounded-xl border border-red-200 bg-white p-4">
                                        <p className="text-xs font-bold uppercase tracking-wide text-red-600">
                                            Rejection Reason
                                        </p>

                                        <p className="mt-2 whitespace-pre-line text-sm font-medium leading-6 text-red-900">
                                            {
                                                application
                                                    .zonal_review
                                                    .rejection_reason
                                            }
                                        </p>
                                    </div>
                                )}

                                <div className="sm:col-span-2">
                                    <Detail
                                        label="Remarks"
                                        value={
                                            application
                                                .zonal_review
                                                .remarks
                                        }
                                    />
                                </div>

                                {application
                                    .zonal_review
                                    .reviewed_at && (
                                    <Detail
                                        label="Reviewed At"
                                        value={
                                            application
                                                .zonal_review
                                                .reviewed_at
                                        }
                                    />
                                )}
                            </div>
                        ) : (
                            <div className="mt-5 rounded-xl bg-white/70 p-4 text-sm text-slate-600">
                                No Zonal review record is
                                available for this application.
                            </div>
                        )}
                    </section>

                    {application.preferences?.length > 0 && (
                        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900">
                                Transfer Preferences
                            </h3>

                            <div className="mt-5 space-y-3">
                                {application.preferences.map(
                                    (preference, index) => (
                                        <div
                                            key={preference.id}
                                            className="flex items-start gap-4 rounded-xl border border-slate-200 p-4"
                                        >
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-50 text-sm font-bold text-violet-700">
                                                {index + 1}
                                            </div>

                                            <div>
                                                <p className="font-semibold text-slate-900">
                                                    {
                                                        preference
                                                            .school
                                                            ?.name
                                                    }
                                                </p>

                                                <p className="mt-1 text-sm text-slate-500">
                                                    {
                                                        preference
                                                            .school
                                                            ?.division
                                                            ?.name
                                                    }

                                                    {preference
                                                        .school
                                                        ?.division
                                                        ?.zone
                                                        ?.name &&
                                                        ` • ${preference.school.division.zone.name}`}
                                                </p>

                                                {preference
                                                    .school
                                                    ?.census_number && (
                                                    <p className="mt-1 text-xs text-slate-400">
                                                        Census:{' '}
                                                        {
                                                            preference
                                                                .school
                                                                .census_number
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )
                                )}
                            </div>
                        </section>
                    )}
                </div>

                <aside className="space-y-6">
                    {isZonalRejected && (
                        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex items-start gap-3">
                                <Eye className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />

                                <div>
                                    <h3 className="font-bold text-slate-900">
                                        View Only
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        This application was
                                        rejected at Zonal level.
                                        The Provincial Director can
                                        inspect the application and
                                        Zonal decision, but cannot
                                        start Provincial review.
                                    </p>
                                </div>
                            </div>
                        </section>
                    )}

                    {can.decide && (
                        <>
                            <form
                                onSubmit={(event) => {
                                    event.preventDefault();

                                    approveForm.post(
                                        route(
                                            'provincial.transfer-applications.approve',
                                            application.id
                                        ),
                                        {
                                            preserveScroll: true,
                                        }
                                    );
                                }}
                                className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5"
                            >
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="h-5 w-5 text-emerald-700" />

                                    <h3 className="font-bold text-emerald-900">
                                        Approve Application
                                    </h3>
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="recommendation"
                                        value="Recommendation"
                                    />

                                    <input
                                        id="recommendation"
                                        type="text"
                                        value={
                                            approveForm.data
                                                .recommendation
                                        }
                                        onChange={(event) =>
                                            approveForm.setData(
                                                'recommendation',
                                                event.target.value
                                            )
                                        }
                                        className="mt-1 block w-full rounded-xl border-emerald-200"
                                    />

                                    <InputError
                                        message={
                                            approveForm.errors
                                                .recommendation
                                        }
                                        className="mt-2"
                                    />
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="approve_remarks"
                                        value="Remarks"
                                    />

                                    <textarea
                                        id="approve_remarks"
                                        rows="4"
                                        value={
                                            approveForm.data
                                                .remarks
                                        }
                                        onChange={(event) =>
                                            approveForm.setData(
                                                'remarks',
                                                event.target.value
                                            )
                                        }
                                        className="mt-1 block w-full rounded-xl border-emerald-200"
                                    />

                                    <InputError
                                        message={
                                            approveForm.errors
                                                .remarks
                                        }
                                        className="mt-2"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={
                                        approveForm.processing
                                    }
                                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <CheckCircle2 className="h-5 w-5" />

                                    {approveForm.processing
                                        ? 'Approving...'
                                        : 'Approve'}
                                </button>
                            </form>

                            <form
                                onSubmit={(event) => {
                                    event.preventDefault();

                                    rejectForm.post(
                                        route(
                                            'provincial.transfer-applications.reject',
                                            application.id
                                        ),
                                        {
                                            preserveScroll: true,
                                        }
                                    );
                                }}
                                className="rounded-2xl border border-red-200 bg-red-50 p-5"
                            >
                                <div className="flex items-center gap-2">
                                    <XCircle className="h-5 w-5 text-red-700" />

                                    <h3 className="font-bold text-red-900">
                                        Reject Application
                                    </h3>
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="rejection_reason"
                                        value="Rejection Reason"
                                    />

                                    <textarea
                                        id="rejection_reason"
                                        rows="4"
                                        value={
                                            rejectForm.data
                                                .rejection_reason
                                        }
                                        onChange={(event) =>
                                            rejectForm.setData(
                                                'rejection_reason',
                                                event.target.value
                                            )
                                        }
                                        placeholder="Enter rejection reason"
                                        className="mt-1 block w-full rounded-xl border-red-200"
                                    />

                                    <InputError
                                        message={
                                            rejectForm.errors
                                                .rejection_reason
                                        }
                                        className="mt-2"
                                    />
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="reject_remarks"
                                        value="Remarks"
                                    />

                                    <textarea
                                        id="reject_remarks"
                                        rows="3"
                                        value={
                                            rejectForm.data
                                                .remarks
                                        }
                                        onChange={(event) =>
                                            rejectForm.setData(
                                                'remarks',
                                                event.target.value
                                            )
                                        }
                                        className="mt-1 block w-full rounded-xl border-red-200"
                                    />

                                    <InputError
                                        message={
                                            rejectForm.errors
                                                .remarks
                                        }
                                        className="mt-2"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={
                                        rejectForm.processing
                                    }
                                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <XCircle className="h-5 w-5" />

                                    {rejectForm.processing
                                        ? 'Rejecting...'
                                        : 'Reject'}
                                </button>
                            </form>

                            <form
                                onSubmit={(event) => {
                                    event.preventDefault();

                                    returnForm.post(
                                        route(
                                            'provincial.transfer-applications.return-to-zone',
                                            application.id
                                        ),
                                        {
                                            preserveScroll: true,
                                        }
                                    );
                                }}
                                className="rounded-2xl border border-violet-200 bg-violet-50 p-5"
                            >
                                <div className="flex items-center gap-2">
                                    <RotateCcw className="h-5 w-5 text-violet-700" />

                                    <h3 className="font-bold text-violet-900">
                                        Return to Zone
                                    </h3>
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="return_reason"
                                        value="Return Reason"
                                    />

                                    <textarea
                                        id="return_reason"
                                        rows="4"
                                        value={
                                            returnForm.data
                                                .return_reason
                                        }
                                        onChange={(event) =>
                                            returnForm.setData(
                                                'return_reason',
                                                event.target.value
                                            )
                                        }
                                        placeholder="Explain what the Zone must clarify"
                                        className="mt-1 block w-full rounded-xl border-violet-200"
                                    />

                                    <InputError
                                        message={
                                            returnForm.errors
                                                .return_reason
                                        }
                                        className="mt-2"
                                    />
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="return_remarks"
                                        value="Remarks"
                                    />

                                    <textarea
                                        id="return_remarks"
                                        rows="3"
                                        value={
                                            returnForm.data
                                                .remarks
                                        }
                                        onChange={(event) =>
                                            returnForm.setData(
                                                'remarks',
                                                event.target.value
                                            )
                                        }
                                        className="mt-1 block w-full rounded-xl border-violet-200"
                                    />

                                    <InputError
                                        message={
                                            returnForm.errors
                                                .remarks
                                        }
                                        className="mt-2"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={
                                        returnForm.processing
                                    }
                                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <RotateCcw className="h-5 w-5" />

                                    {returnForm.processing
                                        ? 'Returning...'
                                        : 'Return to Zone'}
                                </button>
                            </form>
                        </>
                    )}

                    {application.provincial_review && (
                        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="h-5 w-5 text-violet-700" />

                                <h3 className="font-bold text-slate-900">
                                    Provincial Decision
                                </h3>
                            </div>

                            <div className="mt-4 space-y-4">
                                <Detail
                                    label="Decision"
                                    value={formatStatus(
                                        application
                                            .provincial_review
                                            .decision
                                    )}
                                />

                                <Detail
                                    label="Recommendation"
                                    value={
                                        application
                                            .provincial_review
                                            .recommendation
                                    }
                                />

                                <Detail
                                    label="Reviewer"
                                    value={
                                        application
                                            .provincial_review
                                            .reviewer
                                            ?.name
                                    }
                                />

                                <Detail
                                    label="Rejection Reason"
                                    value={
                                        application
                                            .provincial_review
                                            .rejection_reason
                                    }
                                />

                                <Detail
                                    label="Return Reason"
                                    value={
                                        application
                                            .provincial_review
                                            .return_reason
                                    }
                                />

                                <Detail
                                    label="Remarks"
                                    value={
                                        application
                                            .provincial_review
                                            .remarks
                                    }
                                />
                            </div>
                        </section>
                    )}
                </aside>
            </div>
        </AdminLayout>
    );
}
