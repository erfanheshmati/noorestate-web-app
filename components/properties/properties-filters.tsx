import CloseIcon from '@/components/icons/close-icon';
import { FilterIcon } from '@/components/icons/filter-icon';
import {
  bedroomOptions,
  dealTypes,
  maximumArea,
  maximumBudget,
  neighborhoods,
  propertyKinds,
  type UpdatePropertyFilter,
  type UpdateRangeFilter,
} from '@/lib/properties-search';
import type { PropertyFilters } from '@/types';
import NumberField from '@/components/shared/number-field';
import RangeSlider from '@/components/shared/range-slider';
import SelectField from '@/components/shared/select-field';

export default function PropertiesFilters({
  filters,
  resultCount,
  idPrefix,
  onUpdate,
  onUpdateRange,
  onUpdateRangeSlider,
  onToggleAmenity,
  onClear,
  onClose,
}: {
  filters: PropertyFilters;
  resultCount: number;
  idPrefix: string;
  onUpdate: UpdatePropertyFilter;
  onUpdateRange: UpdateRangeFilter;
  onUpdateRangeSlider: UpdateRangeFilter;
  onToggleAmenity: (amenity: string) => void;
  onClear: () => void;
  onClose?: () => void;
}) {
  return (
    <div className='flex flex-col gap-3'>
      <div className='flex items-center gap-2'>
        <FilterIcon />
        <h2
          className='flex-1 whitespace-nowrap text-[16px] font-extrabold text-navy'
          id={`${idPrefix}filter-title`}
        >
          فیلترها
        </h2>
        <button
          className='hidden md:block btn-accent'
          onClick={onClear}
          type='button'
        >
          حذف فیلترها
        </button>
        {onClose ? (
          <button
            aria-label='بستن فیلترها'
            className='btn-accent p-1.5'
            onClick={onClose}
            type='button'
          >
            <CloseIcon />
          </button>
        ) : null}
      </div>

      <div className='h-px w-full bg-slate-200' />

      <SelectField
        id={`${idPrefix}neighborhood`}
        label='محله'
        onChange={(value) => onUpdate('neighborhood', value)}
        options={neighborhoods}
        value={filters.neighborhood}
      />
      <SelectField
        id={`${idPrefix}property-kind`}
        label='نوع ملک'
        onChange={(value) => onUpdate('kind', value)}
        options={propertyKinds}
        value={filters.kind}
      />
      <SelectField
        id={`${idPrefix}deal-type`}
        label='نوع معامله'
        onChange={(value) => onUpdate('dealType', value)}
        options={dealTypes}
        value={filters.dealType}
      />
      <SelectField
        id={`${idPrefix}bedrooms`}
        label='تعداد اتاق خواب'
        onChange={(value) => onUpdate('bedrooms', value)}
        options={bedroomOptions}
        value={filters.bedrooms}
      />

      <div className='h-px w-full bg-slate-200' />

      <p className='text-[13px] font-bold text-navy'>محدوده قیمت</p>
      <NumberField
        id={`${idPrefix}minimum-price`}
        label='حداقل بودجه'
        onChange={(value) =>
          onUpdateRange(
            'minimumPrice',
            'maximumPrice',
            maximumBudget,
            'minimum',
            value,
          )
        }
        placeholder='حداقل بودجه از ... تومان'
        value={filters.minimumPrice}
      />
      <NumberField
        id={`${idPrefix}maximum-price`}
        label='حداکثر بودجه'
        onChange={(value) =>
          onUpdateRange(
            'minimumPrice',
            'maximumPrice',
            maximumBudget,
            'maximum',
            value,
          )
        }
        placeholder='حداکثر بودجه تا ... تومان'
        value={filters.maximumPrice}
      />
      <RangeSlider
        idPrefix={`${idPrefix}budget`}
        label='محدوده بودجه'
        maximum={maximumBudget}
        maximumValue={filters.maximumPrice}
        minimum={0}
        minimumValue={filters.minimumPrice}
        onMaximumChange={(value) =>
          onUpdateRangeSlider(
            'minimumPrice',
            'maximumPrice',
            maximumBudget,
            'maximum',
            value,
          )
        }
        onMinimumChange={(value) =>
          onUpdateRangeSlider(
            'minimumPrice',
            'maximumPrice',
            maximumBudget,
            'minimum',
            value,
          )
        }
        step={100_000_000}
        unit='تومان'
      />

      <div className='h-px w-full bg-slate-200' />

      <p className='text-[13px] font-bold text-navy'>محدوده متراژ</p>
      <NumberField
        id={`${idPrefix}minimum-area`}
        label='حداقل متراژ'
        onChange={(value) =>
          onUpdateRange(
            'minimumArea',
            'maximumArea',
            maximumArea,
            'minimum',
            value,
          )
        }
        placeholder='حداقل متراژ از ... متر مربع'
        value={filters.minimumArea}
      />
      <NumberField
        id={`${idPrefix}maximum-area`}
        label='حداکثر متراژ'
        onChange={(value) =>
          onUpdateRange(
            'minimumArea',
            'maximumArea',
            maximumArea,
            'maximum',
            value,
          )
        }
        placeholder='حداکثر متراژ تا ... متر مربع'
        value={filters.maximumArea}
      />
      <RangeSlider
        idPrefix={`${idPrefix}area`}
        label='محدوده متراژ'
        maximum={maximumArea}
        maximumValue={filters.maximumArea}
        minimum={0}
        minimumValue={filters.minimumArea}
        onMaximumChange={(value) =>
          onUpdateRangeSlider(
            'minimumArea',
            'maximumArea',
            maximumArea,
            'maximum',
            value,
          )
        }
        onMinimumChange={(value) =>
          onUpdateRangeSlider(
            'minimumArea',
            'maximumArea',
            maximumArea,
            'minimum',
            value,
          )
        }
        step={10}
        unit='متر'
      />

      <div className='h-px w-full bg-slate-200' />

      <p className='text-[13px] font-bold text-navy'>امکانات رفاهی</p>
      <div className='flex flex-wrap gap-1.5'>
        {[
          'پارکینگ',
          'آسانسور',
          'انباری',
          'بالکن',
          'پکیج و رادیاتور',
          'اسپلیت',
        ].map((amenity) => {
          const selected = filters.amenities.includes(amenity);

          return (
            <button
              aria-pressed={selected}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-smooth cursor-pointer ${
                selected
                  ? 'bg-navy text-background'
                  : 'bg-sand text-navy hover:bg-gold/20'
              }`}
              key={amenity}
              onClick={() => onToggleAmenity(amenity)}
              type='button'
            >
              {amenity}
            </button>
          );
        })}
      </div>

      {onClose ? (
        <div className='sticky -bottom-6 bg-background z-10 -mx-4 p-4 grid grid-cols-2 gap-4'>
          <button
            className='btn-primary w-full'
            onClick={onClose}
            type='button'
          >
            مشاهده {resultCount.toLocaleString('fa-IR')} مورد
          </button>
          <button className='btn-accent w-full' onClick={onClear} type='button'>
            حذف فیلترها
          </button>
        </div>
      ) : null}
    </div>
  );
}
