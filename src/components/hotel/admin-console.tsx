import { useState, type ChangeEvent } from 'react';
import { Link } from '@tanstack/react-router';
import {
  ArrowUpRight,
  BedDouble,
  Download,
  Eye,
  LayoutGrid,
  Palette,
  RotateCcw,
  Sparkles,
  Upload,
  Users,
} from 'lucide-react';
import { useHotel } from './hotel-context';
import { hotelImages, type HotelImageKey } from './hotel-media';
import {
  ACCENT_PRESETS,
  IMAGE_OPTIONS,
  mergeSiteConfig,
  type AccentPreset,
  type RoomConfig,
} from '@/lib/site-config';

type AdminTab = 'brand' | 'team' | 'rooms' | 'sections' | 'operations';

function isImageKey(value: string): value is HotelImageKey {
  return value in hotelImages;
}

function isAccentPreset(value: string): value is AccentPreset {
  return value in ACCENT_PRESETS;
}

export function AdminConsole() {
  const { t, siteConfig, updateSiteConfig, replaceSiteConfig, resetSiteConfig } = useHotel();
  const [activeTab, setActiveTab] = useState<AdminTab>('brand');
  const [notice, setNotice] = useState('');

  function updateRoom(roomId: string, patch: Partial<RoomConfig>) {
    updateSiteConfig((current) => ({
      ...current,
      rooms: current.rooms.map((room) => (room.id === roomId ? { ...room, ...patch } : room)),
    }));
  }

  function exportConfig() {
    const blob = new Blob([JSON.stringify(siteConfig, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mirante-site-config.json';
    link.click();
    URL.revokeObjectURL(url);
    setNotice(t('Configuration exported as JSON.', 'Configuração exportada em JSON.'));
  }

  function importConfig(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    void file.text().then((raw) => {
      try {
        const parsed: unknown = JSON.parse(raw);
        replaceSiteConfig(mergeSiteConfig(parsed));
        setNotice(t('Configuration imported and applied.', 'Configuração importada e aplicada.'));
      } catch {
        setNotice(t('Invalid JSON configuration file.', 'Ficheiro JSON inválido.'));
      }
    });
  }

  return (
    <main id="main-content" className="admin-shell">
      <header className="admin-topbar">
        <div>
          <p className="eyebrow">{siteConfig.brand.hotelName.toUpperCase()} · {t('LIVE CONTROL CENTER', 'CENTRO DE CONTROLO')}</p>
          <h1>{t('Website Admin', 'Administração do Website')}</h1>
          <p className="admin-subtitle">
            {t(
              'Every change you make here takes effect immediately across all pages and open tabs.',
              'Todas as alterações feitas aqui entram em vigor imediatamente em todas as páginas.',
            )}
          </p>
        </div>
        <div className="admin-actions">
          <span className="admin-live-pill">
            <span className="admin-live-dot" />
            {t('Live Sync Active', 'Sincronização Ativa')}
          </span>
          <button type="button" className="admin-btn-secondary" onClick={exportConfig}>
            <Download size={14} />
            {t('Export', 'Exportar')}
          </button>
          <label className="admin-btn-secondary admin-upload-btn">
            <Upload size={14} />
            {t('Import', 'Importar')}
            <input type="file" accept="application/json" onChange={importConfig} />
          </label>
          <button
            type="button"
            className="admin-btn-secondary"
            onClick={() => {
              resetSiteConfig();
              setNotice(t('Restored default hotel configuration.', 'Configuração padrão restaurada.'));
            }}
          >
            <RotateCcw size={14} />
            {t('Reset', 'Repor')}
          </button>
          <Link to="/" className="button-primary">
            <Eye size={14} />
            {t('View Live Site', 'Ver Site')}
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </header>

      {notice && (
        <p className="admin-notice" role="status">
          {notice}
        </p>
      )}

      <div className="admin-layout">
        <nav className="admin-sidebar" aria-label={t('Admin sections', 'Secções de administração')}>
          <button
            type="button"
            className={activeTab === 'brand' ? 'admin-nav-item active' : 'admin-nav-item'}
            onClick={() => setActiveTab('brand')}
          >
            <Sparkles size={16} />
            {t('Brand & Hero', 'Marca & Hero')}
          </button>
          <button
            type="button"
            className={activeTab === 'team' ? 'admin-nav-item active' : 'admin-nav-item'}
            onClick={() => setActiveTab('team')}
          >
            <Users size={16} />
            {t('Team & Arrival', 'Equipa & Chegada')}
          </button>
          <button
            type="button"
            className={activeTab === 'rooms' ? 'admin-nav-item active' : 'admin-nav-item'}
            onClick={() => setActiveTab('rooms')}
          >
            <BedDouble size={16} />
            {t('Rooms & Rates', 'Quartos & Tarifas')}
          </button>
          <button
            type="button"
            className={activeTab === 'sections' ? 'admin-nav-item active' : 'admin-nav-item'}
            onClick={() => setActiveTab('sections')}
          >
            <LayoutGrid size={16} />
            {t('Page Sections', 'Secções da Página')}
          </button>
          <button
            type="button"
            className={activeTab === 'operations' ? 'admin-nav-item active' : 'admin-nav-item'}
            onClick={() => setActiveTab('operations')}
          >
            <Palette size={16} />
            {t('Theme & Operations', 'Tema & Operações')}
          </button>
        </nav>

        <section className="admin-panel">
          {activeTab === 'brand' && (
            <div className="admin-section">
              <h2>{t('Brand Identity & Homepage Hero', 'Identidade da Marca & Hero Principal')}</h2>
              <div className="admin-grid-2">
                <label className="admin-field">
                  <span>{t('Hotel Name', 'Nome do Hotel')}</span>
                  <input
                    type="text"
                    value={siteConfig.brand.hotelName}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        brand: { ...c.brand, hotelName: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>{t('City', 'Cidade')}</span>
                  <input
                    type="text"
                    value={siteConfig.brand.hotelCity}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        brand: { ...c.brand, hotelCity: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>{t('Top Tagline (EN)', 'Frase Topo (EN)')}</span>
                  <input
                    type="text"
                    value={siteConfig.brand.taglineEn}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        brand: { ...c.brand, taglineEn: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>{t('Top Tagline (PT)', 'Frase Topo (PT)')}</span>
                  <input
                    type="text"
                    value={siteConfig.brand.taglinePt}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        brand: { ...c.brand, taglinePt: event.target.value },
                      }))
                    }
                  />
                </label>
              </div>

              <hr className="admin-divider" />

              <div className="admin-grid-2">
                <label className="admin-field">
                  <span>{t('Hero Media Type', 'Tipo de Média do Hero')}</span>
                  <select
                    value={siteConfig.hero.mediaMode}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        hero: {
                          ...c.hero,
                          mediaMode: event.target.value === 'video' ? 'video' : 'image',
                        },
                      }))
                    }
                  >
                    <option value="image">{t('Editorial Hero Image', 'Imagem Hero Editorial')}</option>
                    <option value="video">{t('Arrival Concept Film', 'Vídeo Conceptual de Chegada')}</option>
                  </select>
                </label>
                <label className="admin-field">
                  <span>{t('Hero Image / Poster', 'Imagem Hero / Poster')}</span>
                  <select
                    value={siteConfig.hero.imageKey}
                    onChange={(event) => {
                      const val = event.target.value;
                      if (!isImageKey(val)) return;
                      updateSiteConfig((c) => ({
                        ...c,
                        hero: { ...c.hero, imageKey: val },
                      }));
                    }}
                  >
                    {IMAGE_OPTIONS.map((option) => (
                      <option key={option.key} value={option.key}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="admin-preview-card">
                <img
                  src={hotelImages[siteConfig.hero.imageKey]}
                  alt="Hero preview"
                />
                <span>{t('Current Hero Visual Preview', 'Pré-visualização do Hero Atual')}</span>
              </div>

              <div className="admin-grid-2">
                <label className="admin-field">
                  <span>{t('Hero Headline (EN)', 'Título Hero (EN)')}</span>
                  <input
                    type="text"
                    value={siteConfig.hero.titleEn}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        hero: { ...c.hero, titleEn: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>{t('Hero Headline (PT)', 'Título Hero (PT)')}</span>
                  <input
                    type="text"
                    value={siteConfig.hero.titlePt}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        hero: { ...c.hero, titlePt: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>{t('Hero Italic Line (EN)', 'Linha Itálica (EN)')}</span>
                  <input
                    type="text"
                    value={siteConfig.hero.italicEn}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        hero: { ...c.hero, italicEn: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>{t('Hero Italic Line (PT)', 'Linha Itálica (PT)')}</span>
                  <input
                    type="text"
                    value={siteConfig.hero.italicPt}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        hero: { ...c.hero, italicPt: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>{t('Hero Subtitle (EN)', 'Subtítulo Hero (EN)')}</span>
                  <textarea
                    rows={3}
                    value={siteConfig.hero.subtitleEn}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        hero: { ...c.hero, subtitleEn: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>{t('Hero Subtitle (PT)', 'Subtítulo Hero (PT)')}</span>
                  <textarea
                    rows={3}
                    value={siteConfig.hero.subtitlePt}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        hero: { ...c.hero, subtitlePt: event.target.value },
                      }))
                    }
                  />
                </label>
              </div>
            </div>
          )}

          {activeTab === 'team' && (
            <div className="admin-section">
              <h2>{t('Hotel Team & Arrival Showcase', 'Equipa do Hotel & Chegada')}</h2>
              <label className="admin-toggle">
                <input
                  type="checkbox"
                  checked={siteConfig.team.enabled}
                  onChange={(event) =>
                    updateSiteConfig((c) => ({
                      ...c,
                      team: { ...c.team, enabled: event.target.checked },
                    }))
                  }
                />
                <span>{t('Show Team & Arrival section on homepage', 'Mostrar secção de Equipa na página inicial')}</span>
              </label>

              <label className="admin-field">
                <span>{t('Team Image', 'Imagem da Equipa')}</span>
                <select
                  value={siteConfig.team.imageKey}
                  onChange={(event) => {
                    const val = event.target.value;
                    if (!isImageKey(val)) return;
                    updateSiteConfig((c) => ({
                      ...c,
                      team: { ...c.team, imageKey: val },
                    }));
                  }}
                >
                  {IMAGE_OPTIONS.map((option) => (
                    <option key={option.key} value={option.key}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <div className="admin-preview-card">
                <img src={hotelImages[siteConfig.team.imageKey]} alt="Team preview" />
                <span>{t('Hotel Team at Entrance Preview', 'Pré-visualização da Equipa à Entrada')}</span>
              </div>

              <div className="admin-grid-2">
                <label className="admin-field">
                  <span>{t('Title (EN)', 'Título (EN)')}</span>
                  <input
                    type="text"
                    value={siteConfig.team.titleEn}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        team: { ...c.team, titleEn: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>{t('Title (PT)', 'Título (PT)')}</span>
                  <input
                    type="text"
                    value={siteConfig.team.titlePt}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        team: { ...c.team, titlePt: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>{t('Description (EN)', 'Descrição (EN)')}</span>
                  <textarea
                    rows={3}
                    value={siteConfig.team.bodyEn}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        team: { ...c.team, bodyEn: event.target.value },
                      }))
                    }
                  />
                </label>
                <label className="admin-field">
                  <span>{t('Description (PT)', 'Descrição (PT)')}</span>
                  <textarea
                    rows={3}
                    value={siteConfig.team.bodyPt}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        team: { ...c.team, bodyPt: event.target.value },
                      }))
                    }
                  />
                </label>
              </div>
            </div>
          )}

          {activeTab === 'rooms' && (
            <div className="admin-section">
              <h2>{t('Rooms & Nightly Rates', 'Quartos & Tarifas')}</h2>
              <div className="admin-rooms-list">
                {siteConfig.rooms.map((room) => (
                  <article key={room.id} className="admin-room-card">
                    <div className="admin-room-header">
                      <img src={hotelImages[room.imageKey]} alt={room.nameEn} />
                      <div className="admin-grid-2" style={{ flex: 1 }}>
                        <label className="admin-field">
                          <span>{t('Name (EN)', 'Nome (EN)')}</span>
                          <input
                            type="text"
                            value={room.nameEn}
                            onChange={(event) => updateRoom(room.id, { nameEn: event.target.value })}
                          />
                        </label>
                        <label className="admin-field">
                          <span>{t('Name (PT)', 'Nome (PT)')}</span>
                          <input
                            type="text"
                            value={room.namePt}
                            onChange={(event) => updateRoom(room.id, { namePt: event.target.value })}
                          />
                        </label>
                        <label className="admin-field">
                          <span>{t('Rate (EN)', 'Tarifa (EN)')}</span>
                          <input
                            type="text"
                            value={room.rateEn}
                            onChange={(event) => updateRoom(room.id, { rateEn: event.target.value })}
                          />
                        </label>
                        <label className="admin-field">
                          <span>{t('Rate (PT)', 'Tarifa (PT)')}</span>
                          <input
                            type="text"
                            value={room.ratePt}
                            onChange={(event) => updateRoom(room.id, { ratePt: event.target.value })}
                          />
                        </label>
                        <label className="admin-field">
                          <span>{t('Image', 'Imagem')}</span>
                          <select
                            value={room.imageKey}
                            onChange={(event) => {
                              const val = event.target.value;
                              if (isImageKey(val)) updateRoom(room.id, { imageKey: val });
                            }}
                          >
                            {IMAGE_OPTIONS.map((option) => (
                              <option key={option.key} value={option.key}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                    </div>
                    <div className="admin-grid-2">
                      <label className="admin-field">
                        <span>{t('Description (EN)', 'Descrição (EN)')}</span>
                        <input
                          type="text"
                          value={room.descriptionEn}
                          onChange={(event) =>
                            updateRoom(room.id, { descriptionEn: event.target.value })
                          }
                        />
                      </label>
                      <label className="admin-field">
                        <span>{t('Description (PT)', 'Descrição (PT)')}</span>
                        <input
                          type="text"
                          value={room.descriptionPt}
                          onChange={(event) =>
                            updateRoom(room.id, { descriptionPt: event.target.value })
                          }
                        />
                      </label>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sections' && (
            <div className="admin-section">
              <h2>{t('Homepage Section Visibility', 'Visibilidade das Secções')}</h2>
              <div className="admin-toggles-grid">
                {[
                  { key: 'bookingBar', en: 'Booking Preview Bar', pt: 'Barra de Pré-visualização de Reserva' },
                  { key: 'editorialCards', en: 'Editorial Discovery Cards', pt: 'Cartões Editoriais' },
                  { key: 'diningPreview', en: 'Dining Preview Section', pt: 'Secção de Gastronomia' },
                  { key: 'wellnessFeature', en: 'Wellness Film & Feature', pt: 'Secção de Bem-estar' },
                  { key: 'destinationFeature', en: 'Lisbon Destination Feature', pt: 'Secção Destino Lisboa' },
                  { key: 'quoteSection', en: 'Editorial Quote Banner', pt: 'Citação Editorial' },
                  { key: 'galleryPreview', en: 'Gallery Strip Preview', pt: 'Pré-visualização da Galeria' },
                ].map((item) => {
                  const key = item.key;
                  const checked =
                    key === 'bookingBar'
                      ? siteConfig.sections.bookingBar
                      : key === 'editorialCards'
                        ? siteConfig.sections.editorialCards
                        : key === 'diningPreview'
                          ? siteConfig.sections.diningPreview
                          : key === 'wellnessFeature'
                            ? siteConfig.sections.wellnessFeature
                            : key === 'destinationFeature'
                              ? siteConfig.sections.destinationFeature
                              : key === 'quoteSection'
                                ? siteConfig.sections.quoteSection
                                : siteConfig.sections.galleryPreview;
                  return (
                    <label key={item.key} className="admin-toggle-card">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(event) => {
                          const nextVal = event.target.checked;
                          updateSiteConfig((c) => ({
                            ...c,
                            sections: { ...c.sections, [key]: nextVal },
                          }));
                        }}
                      />
                      <span>{t(item.en, item.pt)}</span>
                    </label>
                  );
                })}
                <label className="admin-toggle-card">
                  <input
                    type="checkbox"
                    checked={siteConfig.brand.showConceptNotice}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        brand: { ...c.brand, showConceptNotice: event.target.checked },
                      }))
                    }
                  />
                  <span>{t('Show AI Concept Captions', 'Mostrar legendas de conceito IA')}</span>
                </label>
              </div>
            </div>
          )}

          {activeTab === 'operations' && (
            <div className="admin-section">
              <h2>{t('Theme, Concierge & Booking', 'Tema, Concierge & Reservas')}</h2>
              <div className="admin-grid-2">
                <label className="admin-field">
                  <span>{t('Color Palette Preset', 'Paleta de Cores')}</span>
                  <select
                    value={siteConfig.theme.accentPreset}
                    onChange={(event) => {
                      const val = event.target.value;
                      if (!isAccentPreset(val)) return;
                      updateSiteConfig((c) => ({
                        ...c,
                        theme: { accentPreset: val },
                      }));
                    }}
                  >
                    {Object.entries(ACCENT_PRESETS).map(([presetKey, preset]) => (
                      <option key={presetKey} value={presetKey}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="admin-field">
                  <span>{t('Booking Mode', 'Modo de Reservas')}</span>
                  <select
                    value={siteConfig.operations.bookingMode}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        operations: {
                          ...c.operations,
                          bookingMode: event.target.value === 'external' ? 'external' : 'preview',
                        },
                      }))
                    }
                  >
                    <option value="preview">{t('Concept Preview Only', 'Apenas Pré-visualização')}</option>
                    <option value="external">{t('External Booking Engine URL', 'URL de Motor de Reservas Externo')}</option>
                  </select>
                </label>

                <label className="admin-field">
                  <span>{t('External Booking URL', 'URL de Reservas Externo')}</span>
                  <input
                    type="url"
                    placeholder="https://booking.mirantedacidadehotel.com"
                    value={siteConfig.operations.bookingExternalUrl}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        operations: { ...c.operations, bookingExternalUrl: event.target.value },
                      }))
                    }
                  />
                </label>

                <label className="admin-field">
                  <span>{t('Contact Email', 'Email de Contacto')}</span>
                  <input
                    type="email"
                    placeholder="reservations@mirantedacidadehotel.com"
                    value={siteConfig.operations.contactEmail}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        operations: { ...c.operations, contactEmail: event.target.value },
                      }))
                    }
                  />
                </label>

                <label className="admin-field">
                  <span>{t('Contact Phone', 'Telefone de Contacto')}</span>
                  <input
                    type="text"
                    placeholder="+351 21 000 0000"
                    value={siteConfig.operations.contactPhone}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        operations: { ...c.operations, contactPhone: event.target.value },
                      }))
                    }
                  />
                </label>

                <label className="admin-field">
                  <span>{t('Hotel Street Address', 'Morada do Hotel')}</span>
                  <input
                    type="text"
                    placeholder="Alfama / Castelo, Lisboa"
                    value={siteConfig.operations.contactAddress}
                    onChange={(event) =>
                      updateSiteConfig((c) => ({
                        ...c,
                        operations: { ...c.operations, contactAddress: event.target.value },
                      }))
                    }
                  />
                </label>
              </div>

              <label className="admin-toggle">
                <input
                  type="checkbox"
                  checked={siteConfig.operations.conciergeEnabled}
                  onChange={(event) =>
                    updateSiteConfig((c) => ({
                      ...c,
                      operations: { ...c.operations, conciergeEnabled: event.target.checked },
                    }))
                  }
                />
                <span>{t('Enable Bilingual AI Concierge Helper on all pages', 'Ativar Assistente Concierge Bilingue em todas as páginas')}</span>
              </label>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
