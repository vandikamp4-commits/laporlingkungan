import { demoTransparency } from '../../shared/demo-transparency.js';

export default function handler(_request, response) {
  response.status(200).json(demoTransparency().stats);
}
