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
    ListChecks,
    PlayCircle,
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

        provincial_approved: 'Provincial Approved',
        provincial_rejected: 'Provincial Rejected',

        board_review: 'Board Review',

        approved: 'Approved',
        rejected: 'Rejected',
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
            'border-emerald-200 bg-emerald-50 text-emerald-700',

        provincial_rejected:
            'border-red-200 bg-red-50 text-red-700',

        board_review:
            'border-amber-200 bg-amber-50 text-amber-700',

        approved:
            'border-emerald-200 bg-emerald-50 text-emerald-700',

        rejected:
            'border-red-200 bg-red-50 text-red-700',

        waitlisted:
            'border-indigo-200 bg-indigo-50 text-indigo-700',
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
    schools = [],
    appointmentTypes = [],
    can = {},
}) {
    const isProvincialRejected =
        application.status === 'provincial_rejected';

    const isProvincialApproved =
        application.status === 'provincial_approved';

    const startForm = useForm({});

    const approveForm = useForm({
        recommended_school_id: '',
        effective_date: '',
        appointment_type: 'Permanent',
        decision_reference: '',
        remarks: '',
    });

    const rejectForm = useForm({
        decision_reference: '',
        rejection_reason: '',
        remarks: '',
    });

    const waitlistForm = useForm({
        decision_reference: '',
        waitlist_reason: '',
        remarks: '',
    });

    const startReview = () => {
        startForm.post(
            route(
                'transfer-board.transfer-applications.start-review',
                application.id
            ),
            {
                preserveScroll: true,
            }
        );
    };

    return (
        <AdminLayout
            title="Transfer Board Review"
            header={
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">
                            Transfer Board Review
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            {application.application_number}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href={route(
                                'transfer-board.transfer-applications.index'
                            )}
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                            <ArrowLeft className="h-4 w-4" />

                            Back
                        </Link>

                        {application.submitted_pdf_path && (
                            <a
                                href={route(
                                    'transfer-board.transfer-applications.pdf',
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
                                startForm.processing
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <PlayCircle className="h-5 w-5" />

                            {startForm.processing
                                ? 'Starting Review...'
                                : 'Start Board Review'}
                        </button>
                    )}
                </div>
            </section>

            {isProvincialRejected && (
                <section className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">
                    <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700">
                            <AlertTriangle className="h-6 w-6" />
                        </div>

                        <div>
                            <h2 className="font-bold text-red-900">
                                Rejected by Provincial Director
                            </h2>

                            <p className="mt-1 text-sm leading-6 text-red-800">
                                This application was rejected during
                                Provincial review. It is visible to
                                the Transfer Board for information,
                                transparency and oversight.
                            </p>

                            <p className="mt-2 text-sm font-semibold text-red-900">
                                Transfer Board review cannot be
                                started directly from this status.
                            </p>
                        </div>
                    </div>
                </section>
            )}

            {isProvincialApproved && (
                <section className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                    <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                            <CheckCircle2 className="h-6 w-6" />
                        </div>

                        <div>
                            <h2 className="font-bold text-emerald-900">
                                Approved by Provincial Director
                            </h2>

                            <p className="mt-1 text-sm text-emerald-800">
                                Provincial review has been completed
                                and this application can proceed to
                                Transfer Board review.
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
                                label="Current School"
                                value={
                                    application.current_school
                                        ?.name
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
                                label="Origin Zone"
                                value={
                                    application.origin_zone
                                        ?.name
                                }
                            />

                            <Detail
                                label="Current School Service"
                                value={`${application.current_school_service_months ?? 0} months`}
                            />

                            <Detail
                                label="Transfer Cycle"
                                value={
                                    application.transfer_cycle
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
                        </div>
                    </section>

                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-slate-900">
                            Transfer Request
                        </h3>

                        <div className="mt-5 space-y-5">
                            <Detail
                                label="Reason"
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

                    <section className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
                        <h3 className="text-lg font-bold text-slate-900">
                            Zonal Director Review
                        </h3>

                        <p className="mt-1 text-sm text-slate-600">
                            Decision and recommendation recorded at
                            Zonal level.
                        </p>

                        <div className="mt-5 grid gap-5 sm:grid-cols-2">
                            <Detail
                                label="Decision"
                                value={formatStatus(
                                    application.zonal_review
                                        ?.decision
                                )}
                            />

                            <Detail
                                label="Recommendation"
                                value={
                                    application.zonal_review
                                        ?.recommendation
                                }
                            />

                            <Detail
                                label="Reviewer"
                                value={
                                    application.zonal_review
                                        ?.reviewer?.name
                                }
                            />

                            <Detail
                                label="Reviewer Email"
                                value={
                                    application.zonal_review
                                        ?.reviewer?.email
                                }
                            />

                            {application.zonal_review
                                ?.rejection_reason && (
                                <div className="sm:col-span-2 rounded-xl border border-red-200 bg-white p-4">
                                    <p className="text-xs font-bold uppercase tracking-wide text-red-600">
                                        Rejection Reason
                                    </p>

                                    <p className="mt-2 whitespace-pre-line text-sm font-medium text-red-900">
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
                                            ?.remarks
                                    }
                                />
                            </div>
                        </div>
                    </section>

                    <section
                        className={[
                            'rounded-2xl border p-6',
                            isProvincialRejected
                                ? 'border-red-200 bg-red-50'
                                : 'border-violet-200 bg-violet-50',
                        ].join(' ')}
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900">
                                    Provincial Director Review
                                </h3>

                                <p className="mt-1 text-sm text-slate-600">
                                    Provincial decision that was
                                    forwarded to the Transfer Board.
                                </p>
                            </div>

                            {application.provincial_review
                                ?.decision && (
                                <span
                                    className={[
                                        'rounded-full px-3 py-1 text-xs font-bold',
                                        application
                                            .provincial_review
                                            .decision
                                        === 'rejected'
                                            ? 'bg-red-100 text-red-700'
                                            : application
                                                  .provincial_review
                                                  .decision
                                              === 'approved'
                                            ? 'bg-emerald-100 text-emerald-700'
                                            : 'bg-slate-100 text-slate-700',
                                    ].join(' ')}
                                >
                                    {formatStatus(
                                        application
                                            .provincial_review
                                            .decision
                                    )}
                                </span>
                            )}
                        </div>

                        {application.provincial_review ? (
                            <div className="mt-5 grid gap-5 sm:grid-cols-2">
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
                                    label="Reviewer Email"
                                    value={
                                        application
                                            .provincial_review
                                            .reviewer
                                            ?.email
                                    }
                                />

                                {application
                                    .provincial_review
                                    .rejection_reason && (
                                    <div className="sm:col-span-2 rounded-xl border border-red-200 bg-white p-4">
                                        <p className="text-xs font-bold uppercase tracking-wide text-red-600">
                                            Provincial Rejection
                                            Reason
                                        </p>

                                        <p className="mt-2 whitespace-pre-line text-sm font-medium leading-6 text-red-900">
                                            {
                                                application
                                                    .provincial_review
                                                    .rejection_reason
                                            }
                                        </p>
                                    </div>
                                )}

                                {application
                                    .provincial_review
                                    .return_reason && (
                                    <div className="sm:col-span-2">
                                        <Detail
                                            label="Return Reason"
                                            value={
                                                application
                                                    .provincial_review
                                                    .return_reason
                                            }
                                        />
                                    </div>
                                )}

                                <div className="sm:col-span-2">
                                    <Detail
                                        label="Remarks"
                                        value={
                                            application
                                                .provincial_review
                                                .remarks
                                        }
                                    />
                                </div>
                            </div>
                        ) : (
                            <p className="mt-5 text-sm text-slate-500">
                                No Provincial review record is
                                available.
                            </p>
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
                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-sm font-bold text-indigo-700">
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
                                                        ?.name
                                                        ? ` • ${preference.school.division.zone.name}`
                                                        : ''}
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
                    {isProvincialRejected && (
                        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex items-start gap-3">
                                <Eye className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" />

                                <div>
                                    <h3 className="font-bold text-slate-900">
                                        View Only
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-slate-600">
                                        The Provincial Director
                                        rejected this application.
                                        The Transfer Board can view
                                        the application and decision,
                                        but normal Board review
                                        cannot be started.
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
                                            'transfer-board.transfer-applications.approve',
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
                                        Approve Transfer
                                    </h3>
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="recommended_school_id"
                                        value="Approved School"
                                    />

                                    <select
                                        id="recommended_school_id"
                                        value={
                                            approveForm.data
                                                .recommended_school_id
                                        }
                                        onChange={(event) =>
                                            approveForm.setData(
                                                'recommended_school_id',
                                                event.target.value
                                            )
                                        }
                                        className="mt-1 block w-full rounded-xl border-emerald-200"
                                    >
                                        <option value="">
                                            Select School
                                        </option>

                                        {schools.map(
                                            (school) => (
                                                <option
                                                    key={
                                                        school.id
                                                    }
                                                    value={
                                                        school.id
                                                    }
                                                >
                                                    {
                                                        school.name
                                                    }

                                                    {
                                                        ' - '
                                                    }

                                                    {
                                                        school
                                                            .division
                                                            ?.zone
                                                            ?.name
                                                    }
                                                </option>
                                            )
                                        )}
                                    </select>

                                    <InputError
                                        message={
                                            approveForm
                                                .errors
                                                .recommended_school_id
                                        }
                                        className="mt-2"
                                    />
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="effective_date"
                                        value="Effective Date"
                                    />

                                    <input
                                        id="effective_date"
                                        type="date"
                                        value={
                                            approveForm.data
                                                .effective_date
                                        }
                                        onChange={(event) =>
                                            approveForm.setData(
                                                'effective_date',
                                                event.target.value
                                            )
                                        }
                                        className="mt-1 block w-full rounded-xl border-emerald-200"
                                    />

                                    <InputError
                                        message={
                                            approveForm.errors
                                                .effective_date
                                        }
                                        className="mt-2"
                                    />
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="appointment_type"
                                        value="Appointment Type"
                                    />

                                    <select
                                        id="appointment_type"
                                        value={
                                            approveForm.data
                                                .appointment_type
                                        }
                                        onChange={(event) =>
                                            approveForm.setData(
                                                'appointment_type',
                                                event.target.value
                                            )
                                        }
                                        className="mt-1 block w-full rounded-xl border-emerald-200"
                                    >
                                        {appointmentTypes.map(
                                            (type) => (
                                                <option
                                                    key={type}
                                                    value={type}
                                                >
                                                    {type}
                                                </option>
                                            )
                                        )}
                                    </select>

                                    <InputError
                                        message={
                                            approveForm.errors
                                                .appointment_type
                                        }
                                        className="mt-2"
                                    />
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="approve_reference"
                                        value="Decision Reference"
                                    />

                                    <input
                                        id="approve_reference"
                                        type="text"
                                        value={
                                            approveForm.data
                                                .decision_reference
                                        }
                                        onChange={(event) =>
                                            approveForm.setData(
                                                'decision_reference',
                                                event.target.value
                                            )
                                        }
                                        className="mt-1 block w-full rounded-xl border-emerald-200"
                                    />

                                    <InputError
                                        message={
                                            approveForm.errors
                                                .decision_reference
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
                                        rows="3"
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
                                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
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
                                            'transfer-board.transfer-applications.reject',
                                            application.id
                                        ),
                                        {
                                            preserveScroll: true,
                                        }
                                    );
                                }}
                                className="rounded-2xl border border-red-200 bg-red-50 p-5"
                            >
                                <h3 className="font-bold text-red-900">
                                    Reject Application
                                </h3>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="reject_reference"
                                        value="Decision Reference"
                                    />

                                    <input
                                        id="reject_reference"
                                        type="text"
                                        value={
                                            rejectForm.data
                                                .decision_reference
                                        }
                                        onChange={(event) =>
                                            rejectForm.setData(
                                                'decision_reference',
                                                event.target.value
                                            )
                                        }
                                        className="mt-1 block w-full rounded-xl border-red-200"
                                    />

                                    <InputError
                                        message={
                                            rejectForm.errors
                                                .decision_reference
                                        }
                                        className="mt-2"
                                    />
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="board_rejection_reason"
                                        value="Rejection Reason"
                                    />

                                    <textarea
                                        id="board_rejection_reason"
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
                                        placeholder="Final rejection reason"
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

                                    waitlistForm.post(
                                        route(
                                            'transfer-board.transfer-applications.waitlist',
                                            application.id
                                        ),
                                        {
                                            preserveScroll: true,
                                        }
                                    );
                                }}
                                className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5"
                            >
                                <div className="flex items-center gap-2">
                                    <ListChecks className="h-5 w-5 text-indigo-700" />

                                    <h3 className="font-bold text-indigo-900">
                                        Place on Waitlist
                                    </h3>
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="waitlist_reference"
                                        value="Decision Reference"
                                    />

                                    <input
                                        id="waitlist_reference"
                                        type="text"
                                        value={
                                            waitlistForm.data
                                                .decision_reference
                                        }
                                        onChange={(event) =>
                                            waitlistForm.setData(
                                                'decision_reference',
                                                event.target.value
                                            )
                                        }
                                        className="mt-1 block w-full rounded-xl border-indigo-200"
                                    />

                                    <InputError
                                        message={
                                            waitlistForm.errors
                                                .decision_reference
                                        }
                                        className="mt-2"
                                    />
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="waitlist_reason"
                                        value="Waitlist Reason"
                                    />

                                    <textarea
                                        id="waitlist_reason"
                                        rows="4"
                                        value={
                                            waitlistForm.data
                                                .waitlist_reason
                                        }
                                        onChange={(event) =>
                                            waitlistForm.setData(
                                                'waitlist_reason',
                                                event.target.value
                                            )
                                        }
                                        placeholder="Waitlist reason"
                                        className="mt-1 block w-full rounded-xl border-indigo-200"
                                    />

                                    <InputError
                                        message={
                                            waitlistForm.errors
                                                .waitlist_reason
                                        }
                                        className="mt-2"
                                    />
                                </div>

                                <div className="mt-4">
                                    <InputLabel
                                        htmlFor="waitlist_remarks"
                                        value="Remarks"
                                    />

                                    <textarea
                                        id="waitlist_remarks"
                                        rows="3"
                                        value={
                                            waitlistForm.data
                                                .remarks
                                        }
                                        onChange={(event) =>
                                            waitlistForm.setData(
                                                'remarks',
                                                event.target.value
                                            )
                                        }
                                        className="mt-1 block w-full rounded-xl border-indigo-200"
                                    />

                                    <InputError
                                        message={
                                            waitlistForm.errors
                                                .remarks
                                        }
                                        className="mt-2"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={
                                        waitlistForm.processing
                                    }
                                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <ListChecks className="h-5 w-5" />

                                    {waitlistForm.processing
                                        ? 'Processing...'
                                        : 'Waitlist'}
                                </button>
                            </form>
                        </>
                    )}

                    {application.transfer_board_decision && (
                        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                            <div className="flex items-center gap-2">
                                <ShieldCheck className="h-5 w-5 text-indigo-700" />

                                <h3 className="font-bold text-slate-900">
                                    Final Board Decision
                                </h3>
                            </div>

                            <div className="mt-4 space-y-4">
                                <Detail
                                    label="Decision"
                                    value={formatStatus(
                                        application
                                            .transfer_board_decision
                                            .decision
                                    )}
                                />

                                <Detail
                                    label="Reference"
                                    value={
                                        application
                                            .transfer_board_decision
                                            .decision_reference
                                    }
                                />

                                <Detail
                                    label="Reviewer"
                                    value={
                                        application
                                            .transfer_board_decision
                                            .reviewer
                                            ?.name
                                    }
                                />

                                <Detail
                                    label="Approved School"
                                    value={
                                        application
                                            .transfer_board_decision
                                            .recommended_school
                                            ?.name
                                    }
                                />

                                <Detail
                                    label="Effective Date"
                                    value={
                                        application
                                            .transfer_board_decision
                                            .effective_date
                                    }
                                />

                                <Detail
                                    label="Appointment Type"
                                    value={
                                        application
                                            .transfer_board_decision
                                            .appointment_type
                                    }
                                />

                                <Detail
                                    label="Rejection Reason"
                                    value={
                                        application
                                            .transfer_board_decision
                                            .rejection_reason
                                    }
                                />

                                <Detail
                                    label="Waitlist Reason"
                                    value={
                                        application
                                            .transfer_board_decision
                                            .waitlist_reason
                                    }
                                />

                                <Detail
                                    label="Remarks"
                                    value={
                                        application
                                            .transfer_board_decision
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
