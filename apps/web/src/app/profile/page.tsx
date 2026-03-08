"use client";

import { sampleIntent, sampleSeeker } from "../../lib/fallback-data";
import { useAuth } from "../../components/auth-provider";

export default function ProfilePage() {
  const { session } = useAuth();
  const profile = session?.user ?? sampleSeeker;
  const intent = session?.intent ?? (profile.role === "SEEKER" ? sampleIntent : null);

  return (
    <section>
      <div className="section-head">
        <div>
          <p className="eyebrow">User Profile</p>
          <h2>User trust state and preference capture</h2>
        </div>
        <p>
          The profile model separates static user information from move-in intent and roommate
          preferences so matching can stay time-aware and auditable.
        </p>
      </div>

      <div className="profile-grid">
        <article className="profile-card">
          <div className="profile-header">
            <div>
              <p className="eyebrow">{profile.occupation}</p>
              <h3>{profile.fullName}</h3>
              <p className="muted">{profile.bio}</p>
              <p className="muted">{profile.email}</p>
            </div>
            <div className="verification-status">
              <strong>{profile.verification.level}</strong>
              <span>Provider {profile.verification.provider ?? "pending"}</span>
            </div>
          </div>

          <div className="breakdown-row">
            <span>Email verified</span>
            <strong>{profile.verification.emailVerified ? "Yes" : "No"}</strong>
          </div>
          <div className="breakdown-row">
            <span>Phone verified</span>
            <strong>{profile.verification.phoneVerified ? "Yes" : "No"}</strong>
          </div>
          <div className="breakdown-row">
            <span>Risk score</span>
            <strong>{profile.verification.riskScore ?? "n/a"}</strong>
          </div>
        </article>

        <article className="profile-card">
          <h3>Move-in intent</h3>
          <div className="breakdown-row">
            <span>Preferred areas</span>
            <strong>
              {intent ? (intent.preferredAreas.length ? intent.preferredAreas.join(", ") : "Flexible") : "Not set"}
            </strong>
          </div>
          <div className="breakdown-row">
            <span>Budget cap</span>
            <strong>
              {intent ? `${intent.budget.currency} ${intent.budget.max.toLocaleString()}` : "Not set"}
            </strong>
          </div>
          <div className="breakdown-row">
            <span>Stay length</span>
            <strong>{intent ? `${intent.stayLengthMonths} months` : "Not set"}</strong>
          </div>
        </article>

        <article className="profile-card">
          <h3>Lifestyle</h3>
          <div className="breakdown-row">
            <span>Cleanliness</span>
            <strong>{profile.lifestyle.cleanliness}/5</strong>
          </div>
          <div className="breakdown-row">
            <span>Noise tolerance</span>
            <strong>{profile.lifestyle.noiseTolerance}/5</strong>
          </div>
          <div className="breakdown-row">
            <span>Work from home</span>
            <strong>{profile.lifestyle.workFromHomeDays} days/week</strong>
          </div>
        </article>

        <article className="profile-card">
          <h3>Preferences</h3>
          <div className="breakdown-row">
            <span>Preferred social style</span>
            <strong>{profile.preferences.preferredSocialStyle}</strong>
          </div>
          <div className="breakdown-row">
            <span>Max roommates</span>
            <strong>{profile.preferences.maxRoommates}</strong>
          </div>
          <div className="chip-row">
            {profile.preferences.dealBreakers.map((breaker) => (
              <span key={breaker} className="chip">
                {breaker}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
