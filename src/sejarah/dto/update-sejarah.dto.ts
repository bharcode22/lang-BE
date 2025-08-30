import { PartialType } from '@nestjs/mapped-types';
import { CreateSejarahDto } from './create-sejarah.dto';

export class UpdateSejarahDto extends PartialType(CreateSejarahDto) {}
