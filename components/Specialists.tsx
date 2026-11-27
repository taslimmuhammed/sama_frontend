'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { useSite } from './SiteProvider';
import { WaLink } from './WaLink';
import { DOCTORS, type Doctor } from '@/lib/doctors';
import { DOMAINS, DOMAIN_KEYS, type DomainKey } from '@/lib/domains';
import { CLINIC, WA_TEXT, waDoctorText } from '@/lib/site';

const INITIAL_DOCS = 8;
type Filter = 'all' | DomainKey;

const initials = (name: string) =>
  name
    .replace(/^(Dr|Mr|Mrs|Ms|Prof)\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

function Avatar({ doctor }: { doctor: Doctor }) {
  const dom = DOMAINS[doctor.domains[0]] ?? DOMAINS.mental;
  return (
    <div className="avatar" style={{ '--a1': dom.a1, '--a2': dom.a2 }} aria-hidden="true">
      {doctor.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={doctor.photo} alt="" loading="lazy" />
      ) : (
        <span>{initials(doctor.name)}</span>
      )}
    </div>
  );
}

/** Experience, languages and session types: only the ones we know, one column each. */
function ProfileFacts({ doctor: d }: { doctor: Doctor }) {
  const facts: Array<[string, string]> = [];
  if (d.exp != null) facts.push(['Experience', `${d.exp}+ years`]);
  if (d.langs?.length) facts.push(['Languages', d.langs.join(', ')]);
  facts.push(['Sessions', d.modes.join(', ')]);
  return (
    <div className="modal__facts" style={{ gridTemplateColumns: `repeat(${facts.length}, 1fr)` }}>
      {facts.map(([label, value]) => (
        <div className="fact" key={label}><small>{label}</small><strong>{value}</strong></div>
      ))}
    </div>
  );
}

function matches(d: Doctor, filter: Filter, q: string) {
  if (filter !== 'all' && !d.domains.includes(filter)) return false;
  const query = q.trim().toLowerCase();
  if (!query) return true;
  const hay = [d.name, d.role, d.qual ?? '', ...d.focus, ...(d.langs ?? []), ...d.domains.map((k) => DOMAINS[k].label)].join(' ').toLowerCase();
  return query.split(/\s+/).every((word) => hay.includes(word));
}

export function Specialists() {
  const { book, toast } = useSite();
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(false);
  /** Bumped on every re-filter so the cards re-run their entrance animation. */
  const [version, setVersion] = useState(0);
  const [keep, setKeep] = useState(0);
  // Wrapped in an object so re-opening the same profile still triggers the effect
  const [profile, setProfile] = useState<{ doctor: Doctor } | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const focusIndex = useRef<number | null>(null);

  // Debounce typing in the search box
  useEffect(() => {
    if (query === search) return;
    const t = setTimeout(() => {
      setSearch(query);
      setKeep(0);
      setVersion((v) => v + 1);
    }, 140);
    return () => clearTimeout(t);
  }, [query, search]);

  const list = useMemo(() => DOCTORS.filter((d) => matches(d, filter, search)), [filter, search]);
  const limited = filter === 'all' && !search && !expanded;
  const shown = limited ? list.slice(0, INITIAL_DOCS) : list;

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: DOCTORS.length };
    DOMAIN_KEYS.forEach((k) => (c[k] = DOCTORS.filter((d) => d.domains.includes(k)).length));
    return c;
  }, []);
  const filters: Array<[Filter, string]> = [['all', 'All'], ...DOMAIN_KEYS.map((k): [Filter, string] => [k, DOMAINS[k].short])];

  // After "Show all", move focus to the first newly revealed card
  useEffect(() => {
    if (focusIndex.current == null) return;
    const card = gridRef.current?.children[focusIndex.current];
    card?.querySelector('button')?.focus({ preventScroll: true });
    focusIndex.current = null;
  }, [version]);

  // Open the profile dialog once its content has rendered
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!profile || !dialog || dialog.open) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }, [profile]);

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  };

  const bookDoctor = (d: Doctor) => {
    if (dialogRef.current?.open) closeModal();
    book({ doctorId: d.id });
    toast(`Booking with ${d.name}. Pick a date & time.`);
  };

  const d = profile?.doctor;

  return (
    <section className="section team" id="specialists">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Our specialists</p>
          <h2>Meet the people who <em>listen</em></h2>
          <p>Psychologists, special educators and physicians, each chosen for their expertise and their warmth.</p>
        </Reveal>
        <Reveal className="team__toolbar">
          <label className="search">
            <span className="sr-only">Search specialists</span>
            <Icon name="search" />
            <input
              type="search"
              id="docSearch"
              placeholder="Search by name, role or concern"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div className="chips" id="docFilters" role="group" aria-label="Filter specialists by service">
            {filters
              .filter(([k]) => counts[k] > 0)
              .map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  className="chip"
                  aria-pressed={k === filter}
                  onClick={() => {
                    setFilter(k);
                    setKeep(0);
                    setVersion((v) => v + 1);
                  }}
                >
                  {label} <span className="count">{counts[k]}</span>
                </button>
              ))}
          </div>
        </Reveal>

        <div className="team__grid" id="docGrid" ref={gridRef}>
          {shown.map((doc, i) => (
            <article
              key={`${version}-${doc.id}`}
              className={i < keep ? 'doc-card is-static' : 'doc-card'}
              data-tone={doc.domains[0]}
              style={{ '--i': Math.max(0, i - keep) }}
            >
              <div className="doc-card__top">
                <Avatar doctor={doc} />
                {doc.exp != null && <span className="exp-badge">{doc.exp}+ yrs</span>}
              </div>
              <h3>{doc.name}</h3>
              <p className="doc-card__role">{doc.role}</p>
              {doc.qual && <p className="doc-card__qual">{doc.qual}</p>}
              {doc.focus.length > 0 && (
                <ul className="tags" aria-label="Focus areas">
                  {doc.focus.slice(0, 3).map((f) => <li key={f}>{f}</li>)}
                </ul>
              )}
              <div className="doc-card__meta">
                {doc.langs?.length ? <span><Icon name="globe" />{doc.langs.join(', ')}</span> : null}
                <span><Icon name="video" />{doc.modes.join(' · ')}</span>
              </div>
              <div className="doc-card__actions">
                <button type="button" className="btn btn--primary btn--sm" aria-label={`Book with ${doc.name}`} onClick={() => bookDoctor(doc)}>
                  Book
                </button>
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  aria-label={`View profile of ${doc.name}`}
                  onClick={() => setProfile({ doctor: doc })}
                >
                  Profile
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="team__empty" id="docEmpty" hidden={list.length > 0}>
          <p><strong>No specialists match that search.</strong></p>
          <p>
            Try another word, or <WaLink text={WA_TEXT.general}>message us</WaLink> and we&apos;ll find the right person for you.
          </p>
        </div>
        <div className="team__more">
          <p className="team__count" id="docCount" aria-live="polite">
            {list.length ? `Showing ${shown.length} of ${list.length} specialist${list.length === 1 ? '' : 's'}` : ''}
          </p>
          <button
            type="button"
            className="btn btn--ghost"
            id="docMore"
            hidden={!(limited && list.length > INITIAL_DOCS)}
            onClick={() => {
              focusIndex.current = INITIAL_DOCS;
              setExpanded(true);
              setKeep(INITIAL_DOCS);
              setVersion((v) => v + 1);
            }}
          >
            Show all {list.length} specialists
          </button>
        </div>
        <noscript>
          <p className="team__empty">{`Please enable JavaScript to browse our specialists, or call us on ${CLINIC.phoneDisplay}.`}</p>
        </noscript>
      </div>

      <dialog
        className="modal"
        id="docModal"
        aria-labelledby="docModalName"
        ref={dialogRef}
        data-tone={d?.domains[0]}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
      >
        <button type="button" className="modal__close" aria-label="Close profile" onClick={closeModal}>
          <Icon name="x" />
        </button>
        <div id="docModalBody">
          {d && (
            <>
              <div className="modal__hero">
                <Avatar doctor={d} />
                <div>
                  <h3 id="docModalName">{d.name}</h3>
                  <p className="modal__role">{d.role}</p>
                  {d.qual && <p className="modal__qual">{d.qual}</p>}
                </div>
              </div>
              <div className="modal__content">
                {d.bio && <p>{d.bio}</p>}
                <ProfileFacts doctor={d} />
                {d.focus.length > 0 && (
                  <>
                    <p className="modal__label">Areas of focus</p>
                    <ul className="tags">{d.focus.map((f) => <li key={f}>{f}</li>)}</ul>
                  </>
                )}
                <p className="modal__label">Service domains</p>
                <ul className="tags">{d.domains.map((k) => <li key={k}>{DOMAINS[k].label}</li>)}</ul>
                <div className="modal__actions">
                  <button type="button" className="btn btn--primary" onClick={() => bookDoctor(d)}>
                    Book with {d.name.split(' ').slice(0, 2).join(' ')} <Icon name="arrow" className="icon--arrow" />
                  </button>
                  <WaLink className="btn btn--wa" text={waDoctorText(d.name)}>
                    <Icon name="wa" /> Ask on WhatsApp
                  </WaLink>
                </div>
              </div>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
