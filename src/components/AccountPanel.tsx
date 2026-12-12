import {
  CheckCircle2,
  ExternalLink,
  LogIn,
  LogOut,
  Plus,
  ShieldCheck,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { MEMBER_SPECIALTIES, useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import type { LanguageCode } from '../i18n/domainTranslations';
import type {
  AlgerianRegistryEntry,
  LexiconEntry,
  MemberSpecialty,
  Recording,
} from '../types';
import { ALGERIAN_WILAYAS, ALGERIAN_WILAYA_CODES } from '../utils/constants';

interface AccountPanelProps {
  recordings: Recording[];
  registry: AlgerianRegistryEntry[];
  lexicon: LexiconEntry[];
  onGoToSubmit: () => void;
  onGoToRegistry: () => void;
  onInspectCode: (catalogCode: string) => void;
}

const ACCOUNT_COPY: Record<
  LanguageCode,
  {
    loadingStatus: string;
    createSuccess: string;
    updateSuccess: string;
    saveError: string;
    signedOutEyebrow: string;
    signedOutHeading: string;
    signedOutLead: string;
    stepsTitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    startNowTitle: string;
    startNowDesc: string;
    canEditLater: string;
    setupEyebrow: string;
    setupHeading: string;
    emailVerifiedPrefix: string;
    phDisplayName: string;
    phAssociation: string;
    phBio: string;
    cancelSignOut: string;
    creatingBtn: string;
    verifiedBadge: string;
    cancelEditBtn: string;
    updateCardTitle: string;
    savingBtn: string;
    privateEmailLabel: string;
    wilayaShortLabel: string;
    associationShortLabel: string;
    unspecified: string;
    ringShortLabel: string;
    contributionsTitle: string;
    contributionsSyncSub: string;
    recentTitle: string;
    statusApproved: string;
    statusPending: string;
    statusRejected: string;
    viewBtn: string;
    noRecordingsYet: string;
  }
> = {
  ar: {
    loadingStatus: 'جاري التحقق من حالة الحساب والاتصال بقاعدة البيانات...',
    createSuccess: 'تم إنشاء حسابك في أرشيف chard-dz بنجاح.',
    updateSuccess: 'تم تحديث بيانات حسابك وحفظها بنجاح.',
    saveError: 'تعذر حفظ بيانات الحساب.',
    signedOutEyebrow: 'العضوية والتوثيق المعتمد — chard-dz',
    signedOutHeading: 'إنشاء حساب جديد أو تسجيل الدخول',
    signedOutLead:
      'أنشئ حسابك الخاص كباحث أو مسجّل ميداني أو مربي حسون لحفظ اسمك المعتمد في جميع المساهمات الصوتية، وسجل التوثيق الجزائري، ومعجم النوطات.',
    stepsTitle: 'خطوات إنشاء الحساب في الأرشيف',
    step1Title: 'التحقق الموثوق عبر حساب Google',
    step1Desc:
      'تُربط عضويتك ببريدك الإلكتروني الموثّق مع عزل بيانات البريد عن العرض العام لحماية الخصوصية.',
    step2Title: 'تعبئة بطاقة التعريف الميدانية',
    step2Desc:
      'بعد التحقق مباشرة، تدخل اسمك المعتمد في الأرشيف، الولاية، الصفة العلمية أو التربوية، ورمز التحجيل الخاص بك إن وجد.',
    step3Title: 'المزامنة التلقائية مع نماذج الإضافة والسجل',
    step3Desc:
      'يُدرج اسمك وولايتك وجمعيتك تلقائياً عند رفع التسجيلات الصوتية أو إضافة قيود جديدة في السجل الجزائري.',
    startNowTitle: 'ابدأ الآن',
    startNowDesc:
      'انقر أدناه لإنشاء حسابك الأول أو الدخول إلى حسابك الحالي في منصة chard-dz.',
    canEditLater: 'يمكنك تعديل اسمك المعتمد وبياناتك الميدانية في أي وقت بعد التسجيل.',
    setupEyebrow: 'الخطوة الأخيرة لتفعيل الحساب',
    setupHeading: 'استكمال إنشاء حساب عضو في chard-dz',
    emailVerifiedPrefix: 'تم التحقق من البريد الإلكتروني:',
    phDisplayName: 'مثال: أبو آدم / محمد بن علي',
    phAssociation: 'مثال: جمعية حماية الحسون',
    phBio: 'مثال: توثيق تغريد الحسون البري في الأطلس التلي',
    cancelSignOut: 'إلغاء وتسجيل الخروج',
    creatingBtn: 'جاري إنشاء الحساب...',
    verifiedBadge: 'حساب عضو موثّق في chard-dz',
    cancelEditBtn: 'إلغاء التعديل',
    updateCardTitle: 'تحديث بطاقة العضوية',
    savingBtn: 'جاري الحفظ...',
    privateEmailLabel: 'البريد الإلكتروني (خاص)',
    wilayaShortLabel: 'الولاية',
    associationShortLabel: 'الجمعية / المرجع',
    unspecified: 'غير محدد',
    ringShortLabel: 'رمز التحجيل / المربي',
    contributionsTitle: 'مساهماتي في أرشيف chard-dz',
    contributionsSyncSub:
      'يتم ربط التسجيلات وبطاقات التوثيق ونوطات المعجم تلقائياً باسمك المعتمد:',
    recentTitle: 'أحدث التسجيلات المنسوبة إليك:',
    statusApproved: 'معتمد',
    statusPending: 'قيد المراجعة',
    statusRejected: 'مرفوض',
    viewBtn: 'عرض',
    noRecordingsYet: 'لا توجد تسجيلات منسوبة إليك بعد. يمكنك رفع أول تسجيل صوتي باسمك الآن.',
  },
  fr: {
    loadingStatus: 'Vérification de votre session et synchronisation...',
    createSuccess: 'Votre compte membre chard-dz a été créé avec succès.',
    updateSuccess: 'Votre profil membre a été mis à jour.',
    saveError: 'Impossible d’enregistrer les informations du compte.',
    signedOutEyebrow: 'Adhésion et attribution certifiée — chard-dz',
    signedOutHeading: 'Créer un compte ou se connecter',
    signedOutLead:
      'Créez votre profil de chercheur, preneur de son ou éleveur afin d’associer votre nom officiel à vos enregistrements, fiches du registre algérien et notes du lexique.',
    stepsTitle: 'Étapes d’ouverture de compte dans l’archive',
    step1Title: 'Authentification sécurisée via Google',
    step1Desc:
      'Votre compte est lié à votre adresse e-mail vérifiée tout en gardant celle-ci strictement privée.',
    step2Title: 'Fiche d’identification de terrain',
    step2Desc:
      'Juste après connexion, renseignez votre nom public, votre wilaya, votre spécialité et votre code de baguage éventuel.',
    step3Title: 'Synchronisation automatique des formulaires',
    step3Desc:
      'Vos coordonnées sont préremplies lors de chaque dépôt audio ou ajout au Registre algérien.',
    startNowTitle: 'Commencer',
    startNowDesc:
      'Cliquez ci-dessous pour ouvrir un premier compte ou accéder à votre espace chard-dz.',
    canEditLater: 'Vous pouvez modifier votre nom public et votre fiche à tout moment.',
    setupEyebrow: 'Dernière étape d’activation',
    setupHeading: 'Finaliser votre profil membre chard-dz',
    emailVerifiedPrefix: 'Adresse e-mail vérifiée :',
    phDisplayName: 'Ex. : Karim Benali / AtlasBio',
    phAssociation: 'Ex. : Association de protection du chardonneret',
    phBio: 'Ex. : Enregistrement du chant sauvage dans le Djurdjura',
    cancelSignOut: 'Annuler et se déconnecter',
    creatingBtn: 'Création du profil...',
    verifiedBadge: 'Compte membre vérifié sur chard-dz',
    cancelEditBtn: 'Annuler',
    updateCardTitle: 'Mettre à jour la fiche membre',
    savingBtn: 'Enregistrement...',
    privateEmailLabel: 'E-mail (privé)',
    wilayaShortLabel: 'Wilaya',
    associationShortLabel: 'Association / Réf.',
    unspecified: 'Non précisé',
    ringShortLabel: 'Code baguage / éleveur',
    contributionsTitle: 'Mes contributions à l’archive chard-dz',
    contributionsSyncSub:
      'Les sons, fiches du registre et notes du lexique sont automatiquement liés à votre nom :',
    recentTitle: 'Vos derniers enregistrements attribués :',
    statusApproved: 'Approuvé',
    statusPending: 'En modération',
    statusRejected: 'Rejeté',
    viewBtn: 'Voir',
    noRecordingsYet:
      'Aucun enregistrement attribué pour l’instant. Vous pouvez déposer votre premier son dès maintenant.',
  },
  en: {
    loadingStatus: 'Checking authentication status and loading profile...',
    createSuccess: 'Your chard-dz member account has been created.',
    updateSuccess: 'Member profile updated and saved successfully.',
    saveError: 'Unable to save member account details.',
    signedOutEyebrow: 'Membership & Credited Attribution — chard-dz',
    signedOutHeading: 'Create an Account or Sign In',
    signedOutLead:
      'Create a researcher, field recordist, or breeder profile to credit your verified name across all audio recordings, Algerian registry cards, and lexicon entries.',
    stepsTitle: 'How Archive Onboarding Works',
    step1Title: 'Verified Sign-in with Google',
    step1Desc:
      'Your membership is secured by your Google account while your private email remains hidden from public pages.',
    step2Title: 'Complete Field Profile Card',
    step2Desc:
      'Right after signing in, set your credited public name, wilaya, specialty, and optional breeder ring code.',
    step3Title: 'Auto-Sync Across Submission Forms',
    step3Desc:
      'Your credited name, wilaya, and club autofill whenever you upload recordings or add Algerian registry entries.',
    startNowTitle: 'Get Started',
    startNowDesc:
      'Click below to create your first account or sign into your existing chard-dz dashboard.',
    canEditLater: 'You can edit your display name and field profile at any time.',
    setupEyebrow: 'Final Step to Activate Account',
    setupHeading: 'Complete Your chard-dz Member Profile',
    emailVerifiedPrefix: 'Verified email address:',
    phDisplayName: 'e.g., Karim Benali / Atlas Acoustics',
    phAssociation: 'e.g., Goldfinch Conservation Society',
    phBio: 'e.g., Documenting wild goldfinch song across the Tell Atlas',
    cancelSignOut: 'Cancel & Sign Out',
    creatingBtn: 'Creating account...',
    verifiedBadge: 'Verified chard-dz Member',
    cancelEditBtn: 'Cancel Edit',
    updateCardTitle: 'Update Member Card',
    savingBtn: 'Saving...',
    privateEmailLabel: 'Email (private)',
    wilayaShortLabel: 'Wilaya',
    associationShortLabel: 'Club / Observatory',
    unspecified: 'Unspecified',
    ringShortLabel: 'Breeder / Ring Code',
    contributionsTitle: 'My Contributions to chard-dz',
    contributionsSyncSub:
      'Recordings, registry entries, and lexicon notes are automatically linked to:',
    recentTitle: 'Your latest credited recordings:',
    statusApproved: 'Approved',
    statusPending: 'Pending review',
    statusRejected: 'Rejected',
    viewBtn: 'Inspect',
    noRecordingsYet:
      'No recordings credited to your profile yet. Upload your first field recording now.',
  },
  es: {
    loadingStatus: 'Verificando estado de sesión y cargando perfil...',
    createSuccess: 'Tu cuenta de miembro en chard-dz se ha creado correctamente.',
    updateSuccess: 'Datos del perfil actualizados correctamente.',
    saveError: 'No se pudieron guardar los datos de la cuenta.',
    signedOutEyebrow: 'Membresía y autoría certificada — chard-dz',
    signedOutHeading: 'Crear cuenta o iniciar sesión',
    signedOutLead:
      'Crea tu perfil de investigador, grabador de campo o criador para acreditar tu nombre en todas las grabaciones, fichas del registro argelino y notas del léxico.',
    stepsTitle: 'Cómo crear tu cuenta en el archivo',
    step1Title: 'Verificación segura con Google',
    step1Desc:
      'Tu cuenta queda vinculada a tu correo verificado manteniendo esa dirección privada frente al público.',
    step2Title: 'Completar ficha de campo',
    step2Desc:
      'Tras iniciar sesión, indica tu nombre público acreditado, wilaya, especialidad y código opcional de anillador.',
    step3Title: 'Sincronización automática en formularios',
    step3Desc:
      'Tu nombre, wilaya y asociación se autocompletan al subir audios o registrar aves en el archivo.',
    startNowTitle: 'Comenzar ahora',
    startNowDesc:
      'Pulsa abajo para abrir una cuenta nueva o entrar a tu panel de chard-dz.',
    canEditLater: 'Podrás editar tu nombre y datos de campo en cualquier momento.',
    setupEyebrow: 'Último paso para activar la cuenta',
    setupHeading: 'Completar perfil de miembro en chard-dz',
    emailVerifiedPrefix: 'Correo electrónico verificado:',
    phDisplayName: 'Ej.: Karim Benali / AtlasBio',
    phAssociation: 'Ej.: Asociación de Conservación del Jilguero',
    phBio: 'Ej.: Documentación de canto silvestre en el Atlas teliano',
    cancelSignOut: 'Cancelar y cerrar sesión',
    creatingBtn: 'Creando cuenta...',
    verifiedBadge: 'Miembro verificado de chard-dz',
    cancelEditBtn: 'Cancelar edición',
    updateCardTitle: 'Actualizar tarjeta de miembro',
    savingBtn: 'Guardando...',
    privateEmailLabel: 'Correo electrónico (privado)',
    wilayaShortLabel: 'Wilaya',
    associationShortLabel: 'Asociación / Ref.',
    unspecified: 'Sin especificar',
    ringShortLabel: 'Código de criador / anilla',
    contributionsTitle: 'Mis aportaciones al archivo chard-dz',
    contributionsSyncSub:
      'Tus grabaciones, fichas del registro y notas del léxico se vinculan automáticamente a:',
    recentTitle: 'Últimas grabaciones acreditadas:',
    statusApproved: 'Aprobado',
    statusPending: 'En revisión',
    statusRejected: 'Rechazado',
    viewBtn: 'Ver',
    noRecordingsYet:
      'Aún no tienes grabaciones acreditadas. Sube ahora tu primera grabación de campo.',
  },
};

export const AccountPanel: React.FC<AccountPanelProps> = ({
  recordings,
  registry,
  lexicon,
  onGoToSubmit,
  onGoToRegistry,
  onInspectCode,
}) => {
  const { lang, t, getWilayaLabel, translateEnum } = useLanguage();
  const copy = ACCOUNT_COPY[lang];

  const {
    authReady,
    user,
    profile,
    privateEmail,
    isLoadingProfile,
    needsProfileSetup,
    authError,
    clearAuthError,
    signInWithGoogle,
    signOutAccount,
    createMemberAccount,
    updateMemberAccount,
  } = useAuth();

  const [displayName, setDisplayName] = useState('');
  const [wilaya, setWilaya] = useState(ALGERIAN_WILAYAS[0]);
  const [specialty, setSpecialty] = useState<MemberSpecialty>('مسجّل ميداني');
  const [association, setAssociation] = useState('');
  const [breederRingCode, setBreederRingCode] = useState('');
  const [bio, setBio] = useState('');

  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName);
      setWilaya(profile.wilaya || ALGERIAN_WILAYAS[0]);
      setSpecialty(profile.specialty || 'مسجّل ميداني');
      setAssociation(profile.association || '');
      setBreederRingCode(profile.breederRingCode || '');
      setBio(profile.bio || '');
    } else if (user && needsProfileSetup) {
      setDisplayName(user.displayName || '');
      setWilaya(ALGERIAN_WILAYAS[0]);
      setSpecialty('مسجّل ميداني');
      setAssociation('');
      setBreederRingCode('');
      setBio('');
    }
  }, [profile, user, needsProfileSetup]);

  const myRecordings = useMemo(() => {
    if (!profile?.displayName) return [];
    const target = profile.displayName.trim().toLowerCase();
    return recordings.filter(
      (r) => r.recordistName.trim().toLowerCase() === target
    );
  }, [recordings, profile]);

  const myRegistry = useMemo(() => {
    if (!profile?.displayName) return [];
    const target = profile.displayName.trim().toLowerCase();
    return registry.filter(
      (entry) =>
        entry.recordistName.trim().toLowerCase() === target ||
        entry.breederName.trim().toLowerCase() === target
    );
  }, [registry, profile]);

  const myLexicon = useMemo(() => {
    if (!profile?.displayName) return [];
    const target = profile.displayName.trim().toLowerCase();
    return lexicon.filter(
      (item) => item.contributorName.trim().toLowerCase() === target
    );
  }, [lexicon, profile]);

  const handleCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);
    clearAuthError();

    setIsSubmitting(true);
    try {
      const payload = {
        displayName,
        wilaya,
        specialty,
        association,
        breederRingCode,
        bio,
      };
      if (needsProfileSetup) {
        await createMemberAccount(payload);
        setFormSuccess(copy.createSuccess);
      } else {
        await updateMemberAccount(payload);
        setFormSuccess(copy.updateSuccess);
        setIsEditing(false);
      }
    } catch (err) {
      setFormError(err instanceof Error ? err.message : copy.saveError);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!authReady || isLoadingProfile) {
    return (
      <section className="mx-auto max-w-4xl rounded-lg border border-[#E4DFD5] bg-white p-10 text-center text-sm text-[#5C635C]">
        {copy.loadingStatus}
      </section>
    );
  }

  // State 1: Signed out
  if (!user) {
    return (
      <section className="mx-auto max-w-5xl">
        <div className="mb-6 border-b border-[#E5E0D8] pb-4">
          <p className="mb-1 text-xs font-medium text-[#9A3412]">
            {copy.signedOutEyebrow}
          </p>
          <h2 className="font-serif text-3xl font-bold text-[#1A1D1A]">
            {copy.signedOutHeading}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#4E544E]">
            {copy.signedOutLead}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-lg border border-[#E4DFD5] bg-white p-6 lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 text-[#1B4332]">
              <UserPlus className="h-5 w-5" />
              <h3 className="text-base font-bold text-[#1A1D1A]">
                {copy.stepsTitle}
              </h3>
            </div>

            <ol className="space-y-4 border-t border-[#EEEAE2] pt-4 text-sm text-[#3C413C]">
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#D8D2C7] bg-[#FAF9F6] font-mono text-xs font-bold text-[#1B4332]">
                  1
                </span>
                <div>
                  <p className="font-semibold text-[#1A1D1A]">{copy.step1Title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5C635C]">
                    {copy.step1Desc}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#D8D2C7] bg-[#FAF9F6] font-mono text-xs font-bold text-[#1B4332]">
                  2
                </span>
                <div>
                  <p className="font-semibold text-[#1A1D1A]">{copy.step2Title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5C635C]">
                    {copy.step2Desc}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#D8D2C7] bg-[#FAF9F6] font-mono text-xs font-bold text-[#1B4332]">
                  3
                </span>
                <div>
                  <p className="font-semibold text-[#1A1D1A]">{copy.step3Title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#5C635C]">
                    {copy.step3Desc}
                  </p>
                </div>
              </li>
            </ol>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-[#E4DFD5] bg-white p-6 lg:col-span-5">
            <div>
              <div className="mb-3 flex items-center gap-2 text-[#1B4332]">
                <ShieldCheck className="h-5 w-5" />
                <h3 className="text-base font-bold text-[#1A1D1A]">
                  {copy.startNowTitle}
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[#5C635C]">
                {copy.startNowDesc}
              </p>

              {authError && (
                <p className="mt-4 rounded-md border border-[#9A3412]/30 bg-[#9A3412]/5 p-3 text-xs text-[#9A3412]">
                  {authError}
                </p>
              )}
            </div>

            <div className="mt-6 space-y-3 border-t border-[#EEEAE2] pt-5">
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#143326]"
              >
                <LogIn className="h-4 w-4" />
                <span>{t.account.signInGoogle}</span>
              </button>
              <p className="text-center text-[11px] text-[#6D736D]">
                {copy.canEditLater}
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // State 2: Complete profile setup
  if (needsProfileSetup) {
    return (
      <section className="mx-auto max-w-3xl">
        <div className="mb-6 border-b border-[#E5E0D8] pb-4">
          <p className="mb-1 text-xs font-medium text-[#1B4332]">
            {copy.setupEyebrow}
          </p>
          <h2 className="font-serif text-3xl font-bold text-[#1A1D1A]">
            {copy.setupHeading}
          </h2>
          <p className="mt-1.5 text-sm text-[#4E544E]">
            {copy.emailVerifiedPrefix}{' '}
            <span dir="ltr" className="font-mono font-medium text-[#1A1D1A]">
              {privateEmail || user.email}
            </span>
          </p>
        </div>

        <form
          onSubmit={handleCreateOrUpdate}
          className="space-y-5 rounded-lg border border-[#E4DFD5] bg-white p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.account.displayNameLabel}
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={copy.phDisplayName}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.account.wilayaLabel}
              </label>
              <select
                value={wilaya}
                onChange={(e) => setWilaya(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              >
                {ALGERIAN_WILAYA_CODES.map((w) => (
                  <option key={w.code} value={w.name}>
                    {w.code} — {getWilayaLabel(w.name)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.account.specialtyLabel}
              </label>
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value as MemberSpecialty)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              >
                {MEMBER_SPECIALTIES.map((sp) => (
                  <option key={sp} value={sp}>
                    {translateEnum(sp)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.account.associationLabel}
              </label>
              <input
                type="text"
                maxLength={100}
                value={association}
                onChange={(e) => setAssociation(e.target.value)}
                placeholder={copy.phAssociation}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.account.ringCodeLabel}
              </label>
              <input
                type="text"
                dir="ltr"
                maxLength={40}
                value={breederRingCode}
                onChange={(e) => setBreederRingCode(e.target.value)}
                placeholder="DZ-16-2026"
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3.5 py-2.5 font-mono text-sm text-[#1A1D1A] tabular-nums focus:border-[#1B4332] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3C413C]">
                {t.account.bioLabel}
              </label>
              <input
                type="text"
                maxLength={400}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder={copy.phBio}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1A1D1A] focus:border-[#1B4332] focus:outline-none"
              />
            </div>
          </div>

          {(formError || authError) && (
            <p className="rounded-md border border-[#9A3412]/30 bg-[#9A3412]/5 p-3 text-xs text-[#9A3412]">
              {formError || authError}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEEAE2] pt-4">
            <button
              type="button"
              onClick={() => void signOutAccount()}
              className="rounded-md border border-[#D8D2C7] px-4 py-2.5 text-xs font-medium text-[#4E544E] hover:border-[#1A1D1A]"
            >
              {copy.cancelSignOut}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-md bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#143326] disabled:opacity-50"
            >
              {isSubmitting ? copy.creatingBtn : t.account.createProfile}
            </button>
          </div>
        </form>
      </section>
    );
  }

  // State 3: Active Account Dashboard
  return (
    <section className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E0D8] pb-4">
        <div>
          <div className="mb-1 flex items-center gap-2 text-xs font-medium text-[#1B4332]">
            <UserCheck className="h-4 w-4" />
            <span>{copy.verifiedBadge}</span>
          </div>
          <h2 className="font-serif text-3xl font-bold text-[#1A1D1A]">
            {profile?.displayName}
          </h2>
          <p className="mt-1 text-xs text-[#5C635C]">
            {translateEnum(profile?.specialty || '')} ·{' '}
            {getWilayaLabel(profile?.wilaya || '')}
            {profile?.association ? ` · ${profile.association}` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setFormSuccess(null);
              setFormError(null);
              setIsEditing((v) => !v);
            }}
            className="rounded-md border border-[#D8D2C7] bg-white px-4 py-2 text-xs font-semibold text-[#1A1D1A] hover:border-[#1B4332]"
          >
            {isEditing ? copy.cancelEditBtn : t.account.editProfile}
          </button>
          <button
            type="button"
            onClick={() => void signOutAccount()}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D8D2C7] bg-white px-4 py-2 text-xs font-medium text-[#9A3412] hover:border-[#9A3412]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{t.account.signOut}</span>
          </button>
        </div>
      </div>

      {formSuccess && (
        <div className="flex items-center gap-2 rounded-md border border-[#1B4332]/30 bg-[#1B4332]/5 px-4 py-3 text-xs font-medium text-[#1B4332]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{formSuccess}</span>
        </div>
      )}

      {isEditing ? (
        <form
          onSubmit={handleCreateOrUpdate}
          className="space-y-4 rounded-lg border border-[#E4DFD5] bg-white p-6"
        >
          <h3 className="text-base font-bold text-[#1A1D1A]">
            {copy.updateCardTitle}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#3C413C]">
                {t.account.displayNameLabel}
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#3C413C]">
                {t.account.wilayaLabel}
              </label>
              <select
                value={wilaya}
                onChange={(e) => setWilaya(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              >
                {ALGERIAN_WILAYA_CODES.map((w) => (
                  <option key={w.code} value={w.name}>
                    {w.code} — {getWilayaLabel(w.name)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#3C413C]">
                {t.account.specialtyLabel}
              </label>
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value as MemberSpecialty)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              >
                {MEMBER_SPECIALTIES.map((sp) => (
                  <option key={sp} value={sp}>
                    {translateEnum(sp)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#3C413C]">
                {t.account.associationLabel}
              </label>
              <input
                type="text"
                maxLength={100}
                value={association}
                onChange={(e) => setAssociation(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#3C413C]">
                {t.account.ringCodeLabel}
              </label>
              <input
                type="text"
                dir="ltr"
                maxLength={40}
                value={breederRingCode}
                onChange={(e) => setBreederRingCode(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 font-mono text-sm tabular-nums"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-[#3C413C]">
                {t.account.bioLabel}
              </label>
              <input
                type="text"
                maxLength={400}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full rounded-md border border-[#D8D2C7] bg-[#FAF9F6] px-3 py-2 text-sm"
              />
            </div>
          </div>

          {formError && <p className="text-xs text-[#9A3412]">{formError}</p>}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-md bg-[#1B4332] px-5 py-2 text-xs font-semibold text-white hover:bg-[#143326]"
            >
              {isSubmitting ? copy.savingBtn : t.account.saveProfile}
            </button>
          </div>
        </form>
      ) : (
        <div className="rounded-lg border border-[#E4DFD5] bg-white p-6">
          <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-[#6D736D]">{copy.privateEmailLabel}</dt>
              <dd dir="ltr" className="mt-1 text-start font-mono font-medium text-[#1A1D1A]">
                {privateEmail || user.email}
              </dd>
            </div>
            <div>
              <dt className="text-[#6D736D]">{copy.wilayaShortLabel}</dt>
              <dd className="mt-1 font-medium text-[#1A1D1A]">
                {getWilayaLabel(profile?.wilaya || '')}
              </dd>
            </div>
            <div>
              <dt className="text-[#6D736D]">{copy.associationShortLabel}</dt>
              <dd className="mt-1 font-medium text-[#1A1D1A]">
                {profile?.association || copy.unspecified}
              </dd>
            </div>
            <div>
              <dt className="text-[#6D736D]">{copy.ringShortLabel}</dt>
              <dd dir="ltr" className="mt-1 text-start font-mono font-medium text-[#1A1D1A] tabular-nums">
                {profile?.breederRingCode || '—'}
              </dd>
            </div>
          </dl>
          {profile?.bio && (
            <p className="mt-4 border-t border-[#EEEAE2] pt-3 text-xs leading-relaxed text-[#4E544E]">
              {profile.bio}
            </p>
          )}
        </div>
      )}

      {/* Member Archive Contributions */}
      <div className="rounded-lg border border-[#E4DFD5] bg-white p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#EEEAE2] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#1A1D1A]">
              {copy.contributionsTitle}
            </h3>
            <p className="mt-0.5 text-xs text-[#5C635C]">
              {copy.contributionsSyncSub} ({profile?.displayName})
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onGoToSubmit}
              className="inline-flex items-center gap-1 rounded-md bg-[#1B4332] px-3 py-2 text-xs font-semibold text-white hover:bg-[#143326]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{t.account.submitRecBtn}</span>
            </button>
            <button
              type="button"
              onClick={onGoToRegistry}
              className="rounded-md border border-[#D8D2C7] bg-white px-3 py-2 text-xs font-medium text-[#1A1D1A] hover:border-[#1B4332]"
            >
              {t.account.openRegistryBtn}
            </button>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-3 gap-4 border-b border-[#EEEAE2] pb-4">
          <div>
            <p className="text-xs text-[#6D736D]">{t.account.myRecordingsTitle}</p>
            <p className="mt-1 font-mono text-xl font-bold text-[#1A1D1A] tabular-nums">
              {myRecordings.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6D736D]">{t.account.myRegistryTitle}</p>
            <p className="mt-1 font-mono text-xl font-bold text-[#1A1D1A] tabular-nums">
              {myRegistry.length}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6D736D]">{t.account.myLexiconTitle}</p>
            <p className="mt-1 font-mono text-xl font-bold text-[#1A1D1A] tabular-nums">
              {myLexicon.length}
            </p>
          </div>
        </div>

        {myRecordings.length > 0 ? (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-[#5C635C]">{copy.recentTitle}</h4>
            {myRecordings.slice(0, 6).map((rec) => (
              <div
                key={rec.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#EEEAE2] bg-[#FAF9F6] px-3 py-2 text-xs"
              >
                <div className="min-w-0 flex-1">
                  <span dir="ltr" className="font-mono font-semibold text-[#1B4332]">
                    {rec.catalogCode}
                  </span>
                  <span className="mx-1.5 text-[#A39E93]">·</span>
                  <span className="font-medium text-[#1A1D1A]">{rec.titleAr}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[#5C635C]">
                    {rec.status === 'approved'
                      ? copy.statusApproved
                      : rec.status === 'pending'
                        ? copy.statusPending
                        : copy.statusRejected}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInspectCode(rec.catalogCode)}
                    className="inline-flex items-center gap-1 font-medium text-[#1B4332] hover:underline"
                  >
                    <span>{copy.viewBtn}</span>
                    <ExternalLink className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[#6D736D]">{copy.noRecordingsYet}</p>
        )}
      </div>
    </section>
  );
};
