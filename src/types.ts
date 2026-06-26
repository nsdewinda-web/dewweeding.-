/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface RSVP {
  id: string;
  name: string;
  presence: 'Hadir' | 'Tidak Hadir';
  guestsCount: number;
  wishes: string;
  createdAt: string;
}

export interface RundownItem {
  time: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Contact {
  name: string;
  relation: string;
  phone: string; // formats for raw dial
  whatsappUrl: string; // format for wa.me redirect
}
